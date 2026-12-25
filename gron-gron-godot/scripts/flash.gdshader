shader_type canvas_item;
// Peint le sprite en blanc un court instant quand il est touché.
uniform float blanc : hint_range(0.0, 1.0) = 0.0;

void fragment() {
	COLOR.rgb = mix(COLOR.rgb, vec3(1.0), blanc);
}
