extends CharacterBody3D

@export var walk_speed := 5.0
@export var run_speed := 8.5
@export var look_sensitivity := 0.008
var move_input := Vector2.ZERO
var look_delta := Vector2.ZERO
var running := false
var first_person := false
var yaw := 0.0
var pitch := -0.22
var camera_pivot: Node3D
var camera: Camera3D

func _ready() -> void:
	var capsule := CollisionShape3D.new()
	var shape := CapsuleShape3D.new()
	shape.radius = 0.42
	shape.height = 1.8
	capsule.shape = shape
	capsule.position.y = 0.9
	add_child(capsule)
	var body := MeshInstance3D.new()
	var mesh := CapsuleMesh.new()
	mesh.radius = 0.4
	mesh.height = 1.75
	body.mesh = mesh
	body.position.y = 0.9
	var mat := StandardMaterial3D.new()
	mat.albedo_color = Color(0.18, 0.29, 0.42)
	body.material_override = mat
	add_child(body)
	camera_pivot = Node3D.new()
	camera_pivot.position.y = 1.55
	add_child(camera_pivot)
	camera = Camera3D.new()
	camera.current = true
	camera.fov = 74
	camera.position = Vector3(0, 0.45, 5.8)
	camera_pivot.add_child(camera)
	_update_camera()

func _physics_process(delta: float) -> void:
	if not is_on_floor():
		velocity.y -= 20.0 * delta
	var input_dir := move_input
	if input_dir.length() > 1.0:
		input_dir = input_dir.normalized()
	var forward := -global_transform.basis.z
	var right := global_transform.basis.x
	var direction := (right * input_dir.x + forward * -input_dir.y).normalized()
	var speed := run_speed if running else walk_speed
	if direction.length() > 0.05:
		velocity.x = direction.x * speed
		velocity.z = direction.z * speed
	else:
		velocity.x = move_toward(velocity.x, 0.0, 18.0 * delta)
		velocity.z = move_toward(velocity.z, 0.0, 18.0 * delta)
	if look_delta.length() > 0.0:
		yaw -= look_delta.x * look_sensitivity
		pitch = clamp(pitch - look_delta.y * look_sensitivity, -0.85, 0.35)
		look_delta = Vector2.ZERO
	rotation.y = yaw
	camera_pivot.rotation.x = pitch
	move_and_slide()

func add_look_delta(value: Vector2) -> void:
	look_delta += value

func toggle_view() -> void:
	first_person = not first_person
	_update_camera()

func _update_camera() -> void:
	if camera == null:
		return
	camera.position = Vector3(0, 0.0, 0.12) if first_person else Vector3(0, 0.45, 5.8)
	camera.fov = 82 if first_person else 74
