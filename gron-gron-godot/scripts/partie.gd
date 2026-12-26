extends CanvasLayer
## Ce qui reste d'une salle à l'autre (les pièces), et l'enchaînement 2D puis 3D.

const SALLE_2D := "res://scenes/salle.tscn"
const SALLE_3D := "res://scenes/salle_3d.tscn"

var pieces := 0
var en_3d := false
var _pieces_a_l_entree := 0
var _voile := ColorRect.new()


func _ready() -> void:
	layer = 10
	_voile.color = Color(0.08, 0.1, 0.1, 0.0)
	_voile.set_anchors_preset(Control.PRESET_FULL_RECT)
	_voile.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(_voile)


func passer_en_3d() -> void:
	_pieces_a_l_entree = pieces
	_changer(SALLE_3D)


## Mort : on recommence la salle avec les pièces qu'on avait en y entrant.
func rejouer_la_salle() -> void:
	pieces = _pieces_a_l_entree
	_changer(SALLE_3D if en_3d else SALLE_2D)


func recommencer() -> void:
	pieces = 0
	_pieces_a_l_entree = 0
	_changer(SALLE_2D)


func _changer(scene: String) -> void:
	var fondu := create_tween()
	fondu.tween_property(_voile, "color:a", 1.0, 0.35)
	fondu.tween_callback(get_tree().change_scene_to_file.bind(scene))
	fondu.tween_property(_voile, "color:a", 0.0, 0.35)
