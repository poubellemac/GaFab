class_name Interface
extends CanvasLayer
## Affichage : cœurs, pièces, messages, viseur.

var viseur_au_centre := false ## en vue première personne
var _reste_message := 0.0

@onready var _coeurs: HBoxContainer = $Coeurs
@onready var _pieces: Label = $Pieces
@onready var _message: Label = $Message
@onready var _panneau: Control = $Panneau
@onready var _viseur: Sprite2D = $Viseur


func _ready() -> void:
	Input.mouse_mode = Input.MOUSE_MODE_HIDDEN


func _process(delta: float) -> void:
	if viseur_au_centre:
		_viseur.position = Vector2(160, 90)
	else:
		_viseur.position = _viseur.get_global_mouse_position().round()
	_reste_message -= delta
	_message.visible = _reste_message > 0.0


func coeurs(nombre: int) -> void:
	for i in _coeurs.get_child_count():
		_coeurs.get_child(i).visible = i < nombre


func pieces(nombre: int) -> void:
	_pieces.text = str(nombre)


func message(texte: String, duree: float) -> void:
	_message.text = texte
	_reste_message = duree


func panneau(titre: String, suite: String) -> void:
	_panneau.get_node("Titre").text = titre
	_panneau.get_node("Suite").text = suite
	_panneau.show()
