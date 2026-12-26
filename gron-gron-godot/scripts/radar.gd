extends Control
## Radar : Gron Gron au centre, ce qui est devant lui vers le haut.
## Points rouges : raptors, plus gros quand ils sont tout près. Points jaunes : pièces.

@export var portee := 136.0 ## pixels de la salle entre le centre et le bord (8,5 GG)

const FOND := Color(0.08, 0.11, 0.11, 0.72)
const TRAIT := Color(0.72, 0.75, 0.66, 0.55)
const ROUGE := Color("ff4b3e")
const JAUNE := Color("ffd23e")
const CONTOUR := Color("141b1b")


func _process(_delta: float) -> void:
	queue_redraw()


func _draw() -> void:
	var heros: Heros = get_tree().get_first_node_in_group("heros")
	if heros == null:
		return
	var centre := size / 2
	var rayon := size.x / 2 - 1
	draw_circle(centre, rayon, FOND)
	draw_arc(centre, rayon / 2, 0, TAU, 32, TRAIT * Color(1, 1, 1, 0.5), 0.5)
	# ce que l'on voit à l'écran
	var camera := get_viewport().get_camera_3d()
	var ouverture := atan(tan(deg_to_rad(camera.fov / 2)) * 16.0 / 9.0)
	for cote: float in [-ouverture, ouverture]:
		draw_line(centre, centre + Vector2.UP.rotated(cote) * rayon, TRAIT, 0.5)
	draw_arc(centre, rayon, 0, TAU, 48, CONTOUR, 1.5)
	for piece: Node2D in get_tree().get_nodes_in_group("pieces"):
		_point(heros, piece.position, centre, rayon, JAUNE, 1.3)
	for raptor: Raptor in get_tree().get_nodes_in_group("raptors"):
		var distance := raptor.position.distance_to(heros.position)
		_point(heros, raptor.position, centre, rayon, ROUGE, clampf(4.2 - distance / 32.0, 1.8, 3.6))
	var fleche := PackedVector2Array([
		centre + Vector2(0, -3.5), centre + Vector2(2.5, 2.5), centre + Vector2(-2.5, 2.5)])
	draw_colored_polygon(fleche, Color.WHITE)


func _point(heros: Heros, endroit: Vector2, centre: Vector2, rayon: float, couleur: Color, taille: float) -> void:
	var place := (endroit - heros.position).rotated(-heros.cap - PI / 2) / portee
	place = place.limit_length(1.0) * (rayon - 3)
	draw_circle(centre + place, taille + 0.7, CONTOUR)
	draw_circle(centre + place, taille, couleur)
