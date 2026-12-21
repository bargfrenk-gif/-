extends CanvasLayer

var player: CharacterBody3D
var joystick_center := Vector2.ZERO
var joystick_value := Vector2.ZERO
var joystick_active := false
var look_active := false
var look_last := Vector2.ZERO
var run_pressed := false
var font: Font

func _ready() -> void:
	player = get_parent().get_node("Player")
	font = ThemeDB.fallback_font
	get_viewport().size_changed.connect(queue_redraw)
	set_process(true)

func _process(_delta: float) -> void:
	if is_instance_valid(player):
		player.move_input = joystick_value
		player.running = run_pressed
	queue_redraw()

func _draw() -> void:
	var size := get_viewport().get_visible_rect().size
	var base := Vector2(105, size.y - 115)
	draw_circle(base, 66, Color(0.05, 0.08, 0.1, 0.32))
	draw_circle(base + joystick_value * 37.0, 28, Color(0.88, 0.92, 0.95, 0.58))
	var run_rect := Rect2(size.x - 112, size.y - 112, 82, 64)
	draw_rect(run_rect, Color(0.10, 0.16, 0.20, 0.72), true, 16)
	draw_string(font, run_rect.position + Vector2(18, 39), "БЕГ", HORIZONTAL_ALIGNMENT_LEFT, -1, 18, Color.WHITE)
	var view_rect := Rect2(size.x - 112, size.y - 196, 82, 64)
	draw_rect(view_rect, Color(0.10, 0.16, 0.20, 0.72), true, 16)
	draw_string(font, view_rect.position + Vector2(13, 38), "ВИД", HORIZONTAL_ALIGNMENT_LEFT, -1, 18, Color.WHITE)
	draw_string(font, Vector2(20, 34), "ТУХОВИЧИ 3D  •  ДЕМО", HORIZONTAL_ALIGNMENT_LEFT, -1, 17, Color(1,1,1,0.78))

func _input(event: InputEvent) -> void:
	var size := get_viewport().get_visible_rect().size
	if event is InputEventScreenTouch:
		var p := event.position
		if event.pressed:
			if p.x < size.x * 0.43 and p.y > size.y * 0.48:
				joystick_active = true
				_update_joystick(p, size)
			elif p.x > size.x - 125 and p.y > size.y - 205 and p.y < size.y - 120:
				run_pressed = true
			elif p.x > size.x - 125 and p.y > size.y - 215 and p.y < size.y - 125:
				pass
			elif p.x > size.x - 125 and p.y > size.y - 205:
				pass
			elif p.x > size.x - 125 and p.y > size.y - 205:
				pass
			elif p.x > size.x - 125 and p.y > size.y - 205:
				pass
			else:
				look_active = true
				look_last = p
		else:
			if joystick_active:
				joystick_active = false
				joystick_value = Vector2.ZERO
			run_pressed = false
			look_active = false
	elif event is InputEventScreenDrag:
		if joystick_active:
			_update_joystick(event.position, size)
		elif look_active and is_instance_valid(player):
			player.add_look_delta(event.position - look_last)
			look_last = event.position
	elif event is InputEventMouseButton and event.pressed and event.button_index == MOUSE_BUTTON_LEFT:
		if event.position.x > size.x - 125 and event.position.y > size.y - 205 and event.position.y < size.y - 125:
			player.toggle_view()

func _update_joystick(p: Vector2, size: Vector2) -> void:
	var center := Vector2(105, size.y - 115)
	joystick_value = (p - center) / 58.0
	if joystick_value.length() > 1.0:
		joystick_value = joystick_value.normalized()
