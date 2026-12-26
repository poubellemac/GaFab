extends Control
## Flèches rouges au bord de l'écran : un raptor arrive de ce côté, hors de la vue.

const MARGE := 12.0


func _draw() -> void:
	var camera := get_viewport().get_camera_3d()
	if camera == null:
		return
	for raptor: Raptor in get_tree().get_nodes_in_group("raptors"):
		var cible := Vector3(raptor.position.x / 16.0, 0.5, (raptor.position.y - 5) / 16.0)
		var vu := camera.global_transform.affine_inverse() * cible
		var bord := tan(deg_to_rad(camera.fov / 2)) * size.x / size.y
		if vu.z < 0 and absf(vu.x) < -vu.z * bord:
			continue
		var sens := signf(vu.x) if vu.x != 0.0 else 1.0
		var pointe := Vector2(size.x / 2 + sens * (size.x / 2 - MARGE), size.y / 2)
		var proche := clampf(1.4 - vu.length() / 8.0, 0.45, 1.2)
		var forme := PackedVector2Array([
			pointe + Vector2(sens * 7, 0) * proche,
			pointe + Vector2(-sens * 5, -9) * proche,
			pointe + Vector2(-sens * 5, 9) * proche,
		])
		draw_colored_polygon(forme, Color("e0403a"))
		forme.append(forme[0])
		draw_polyline(forme, Color("141b1b"), 1.5)
