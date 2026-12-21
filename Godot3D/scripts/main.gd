extends Node3D

const PLAYER_SCRIPT = preload("res://scripts/player.gd")
const UI_SCRIPT = preload("res://scripts/mobile_ui.gd")

var rng := RandomNumberGenerator.new()

func _ready() -> void:
	rng.randomize()
	_make_environment()
	_make_ground()
	_make_road()
	_make_village()
	_make_trees()
	_make_player()
	_make_ui()

func _mat(color: Color, roughness := 0.9) -> StandardMaterial3D:
	var m := StandardMaterial3D.new()
	m.albedo_color = color
	m.roughness = roughness
	return m

func _box(parent: Node3D, size: Vector3, pos: Vector3, material: Material, node_name := "Mesh") -> MeshInstance3D:
	var mesh := BoxMesh.new()
	mesh.size = size
	var node := MeshInstance3D.new()
	node.name = node_name
	node.mesh = mesh
	node.position = pos
	node.material_override = material
	parent.add_child(node)
	return node

func _make_environment() -> void:
	var world := WorldEnvironment.new()
	var env := Environment.new()
	env.background_mode = Environment.BG_SKY
	var sky := Sky.new()
	var sky_mat := ProceduralSkyMaterial.new()
	sky_mat.sky_top_color = Color(0.16, 0.34, 0.55)
	sky_mat.sky_horizon_color = Color(0.72, 0.82, 0.88)
	sky_mat.ground_bottom_color = Color(0.18, 0.22, 0.17)
	sky_mat.ground_horizon_color = Color(0.48, 0.56, 0.45)
	sky.sky_material = sky_mat
	env.sky = sky
	env.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
	env.ambient_light_color = Color(0.72, 0.78, 0.86)
	env.ambient_light_energy = 0.65
	env.tonemap_mode = Environment.TONE_MAPPER_FILMIC
	env.tonemap_exposure = 1.05
	env.fog_enabled = true
	env.fog_light_color = Color(0.67, 0.76, 0.78)
	env.fog_density = 0.0025
	world.environment = env
	add_child(world)
	var sun := DirectionalLight3D.new()
	sun.rotation_degrees = Vector3(-48, -32, 0)
	sun.light_energy = 1.25
	sun.shadow_enabled = true
	sun.directional_shadow_max_distance = 90.0
	add_child(sun)

func _make_ground() -> void:
	var ground := StaticBody3D.new()
	ground.name = "Meadows"
	add_child(ground)
	var mesh := PlaneMesh.new()
	mesh.size = Vector2(260, 260)
	var grass := MeshInstance3D.new()
	grass.mesh = mesh
	grass.material_override = _mat(Color(0.24, 0.39, 0.20))
	ground.add_child(grass)
	var shape := CollisionShape3D.new()
	var box := BoxShape3D.new()
	box.size = Vector3(260, 1, 260)
	shape.shape = box
	shape.position.y = -0.5
	ground.add_child(shape)

func _make_road() -> void:
	var road := MeshInstance3D.new()
	var plane := PlaneMesh.new()
	plane.size = Vector2(13, 230)
	road.mesh = plane
	road.position = Vector3(0, 0.025, 0)
	road.material_override = _mat(Color(0.31, 0.29, 0.25))
	add_child(road)
	for side in [-1.0, 1.0]:
		var verge := MeshInstance3D.new()
		var p := PlaneMesh.new()
		p.size = Vector2(2.2, 230)
		verge.mesh = p
		verge.position = Vector3(side * 7.5, 0.035, 0)
		verge.material_override = _mat(Color(0.36, 0.43, 0.25))
		add_child(verge)

func _make_house(pos: Vector3, scale_factor := 1.0, wall_color := Color(0.76, 0.69, 0.53)) -> void:
	var house := Node3D.new()
	house.position = pos
	add_child(house)
	var walls := _mat(wall_color)
	var roof_mat := _mat(Color(0.25, 0.13, 0.10))
	var trim := _mat(Color(0.91, 0.84, 0.65))
	var window_mat := _mat(Color(0.10, 0.22, 0.29), 0.28)
	var wood := _mat(Color(0.30, 0.18, 0.11))
	var s := scale_factor

	var solid := StaticBody3D.new()
	solid.name = "HouseAndFenceCollision"
	house.add_child(solid)
	_add_box_collision(solid, Vector3(8, 4.2, 7) * s, Vector3(0, 2.1, 0) * s)

	_box(house, Vector3(8, 4.2, 7) * s, Vector3(0, 2.1, 0) * s, walls, "HouseBody")
	_box(house, Vector3(8.8, 0.28, 7.8) * s, Vector3(0, 4.12, 0) * s, trim, "Eaves")

	# Two sloped roof planes form a recognizable village gable.
	var roof_left := _box(house, Vector3(5.15, 0.28, 8.5) * s, Vector3(-2.0, 5.18, 0) * s, roof_mat, "RoofLeft")
	roof_left.rotation_degrees.z = 27
	var roof_right := _box(house, Vector3(5.15, 0.28, 8.5) * s, Vector3(2.0, 5.18, 0) * s, roof_mat, "RoofRight")
	roof_right.rotation_degrees.z = -27
	_box(house, Vector3(0.22, 0.22, 8.7) * s, Vector3(0, 6.35, 0) * s, roof_mat, "RoofRidge")

	_box(house, Vector3(1.25, 2.3, 0.18) * s, Vector3(0, 1.15, 3.58) * s, wood, "Door")
	for x in [-2.4, 2.4]:
		_box(house, Vector3(1.25, 1.15, 0.16) * s, Vector3(x, 2.45, 3.59) * s, window_mat, "Window")
		_box(house, Vector3(1.38, 0.12, 0.2) * s, Vector3(x, 2.45, 3.7) * s, trim, "WindowSill")
		_box(house, Vector3(0.10, 1.22, 0.22) * s, Vector3(x, 2.45, 3.72) * s, trim, "WindowMullion")
	_box(house, Vector3(0.65, 1.8, 0.65) * s, Vector3(2.8, 5.9, -1.7) * s, _mat(Color(0.42, 0.35, 0.29)), "Chimney")

	for z in [-6.0, 6.0]:
		for x in range(-6, 7):
			if z > 0 and x >= -1 and x <= 1:
				continue
			var post_pos := Vector3(float(x), 0.5, z) * s
			var post_size := Vector3(0.13, 1.0, 0.13) * s
			_box(house, post_size, post_pos, trim, "FencePost")
			_add_box_collision(solid, post_size, post_pos)
		var rail_pos := Vector3(0, 0.72, z) * s
		var rail_size := Vector3(12, 0.12, 0.12) * s
		_box(house, rail_size, rail_pos, trim, "FenceRail")
		_add_box_collision(solid, rail_size, rail_pos)
	for x in [-6.0, 6.0]:
		var side_pos := Vector3(x, 0.5, 0) * s
		var side_size := Vector3(0.12, 1.0, 12) * s
		_box(house, side_size, side_pos, trim, "SideFence")
		_add_box_collision(solid, side_size, side_pos)

func _add_box_collision(parent: StaticBody3D, size: Vector3, pos: Vector3) -> void:
	var collision := CollisionShape3D.new()
	var shape := BoxShape3D.new()
	shape.size = size
	collision.shape = shape
	collision.position = pos
	parent.add_child(collision)

func _make_tree(pos: Vector3, size := 1.0) -> void:
	var tree := Node3D.new()
	tree.position = pos
	add_child(tree)
	var trunk := MeshInstance3D.new()
	var cyl := CylinderMesh.new()
	cyl.top_radius = 0.22 * size
	cyl.bottom_radius = 0.34 * size
	cyl.height = 2.5 * size
	trunk.mesh = cyl
	trunk.position.y = 1.25 * size
	trunk.material_override = _mat(Color(0.27, 0.18, 0.11))
	tree.add_child(trunk)
	for i in range(3):
		var crown := MeshInstance3D.new()
		var sphere := SphereMesh.new()
		sphere.radius = (1.45 - i * 0.13) * size
		sphere.height = (2.5 - i * 0.2) * size
		crown.mesh = sphere
		crown.position = Vector3(rng.randf_range(-0.25, 0.25), (2.5 + i * 0.72) * size, rng.randf_range(-0.2, 0.2))
		crown.material_override = _mat(Color(0.13 + rng.randf() * 0.08, 0.29 + rng.randf() * 0.12, 0.12))
		tree.add_child(crown)

func _make_village() -> void:
	var positions := [
		Vector3(-18, 0, -42), Vector3(19, 0, -34), Vector3(-22, 0, -12),
		Vector3(20, 0, 4), Vector3(-19, 0, 27), Vector3(18, 0, 42),
		Vector3(-37, 0, 48), Vector3(38, 0, -52), Vector3(39, 0, 20)
	]
	var colors := [Color(0.78,0.70,0.56), Color(0.68,0.70,0.61), Color(0.78,0.73,0.64), Color(0.67,0.61,0.49)]
	for i in range(positions.size()):
		_make_house(positions[i], rng.randf_range(0.82, 1.12), colors[i % colors.size()])
		var shed := Node3D.new()
		shed.position = positions[i] + Vector3(8, 0, -5)
		add_child(shed)
		_box(shed, Vector3(3.2, 2.2, 3.0), Vector3(0,1.1,0), _mat(Color(0.42,0.32,0.22)), "Shed")
		_box(shed, Vector3(3.7,0.25,3.5), Vector3(0,2.25,0), _mat(Color(0.22,0.17,0.14)), "ShedRoof")

func _make_trees() -> void:
	for i in range(95):
		var x := rng.randf_range(-95, 95)
		var z := rng.randf_range(-105, 105)
		if abs(x) < 10 and abs(z) < 100:
			continue
		_make_tree(Vector3(x, 0, z), rng.randf_range(0.65, 1.35))
	for z in range(-100, 105, 12):
		_make_tree(Vector3(-10.5, 0, float(z)), 0.8)
		_make_tree(Vector3(10.5, 0, float(z)), 0.85)

func _make_player() -> void:
	var player := CharacterBody3D.new()
	player.name = "Player"
	player.set_script(PLAYER_SCRIPT)
	player.position = Vector3(0, 0.15, 18)
	add_child(player)

func _make_ui() -> void:
	var ui := Control.new()
	ui.name = "MobileControls"
	ui.set_script(UI_SCRIPT)
	add_child(ui)
