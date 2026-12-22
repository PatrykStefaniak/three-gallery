export default /*glsl*/ `

varying vec3 vPosition;
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vPattern;

uniform float randomSeed;

#define PI 3.14159265358979
#define MOD3 vec3(.1031,.11369,.13787)

vec3 hash33(vec3 p3) {
	p3 = fract(p3 * MOD3);
    p3 += dot(p3, p3.yxz+19.19);
    return -1.0 + 2.0 * fract(vec3((p3.x + p3.y)*p3.z, (p3.x+p3.z)*p3.y, (p3.y+p3.z)*p3.x));
}

// ? Perlin noise
float pnoise(vec3 p) {
    vec3 pi = floor(p);
    vec3 pf = p - pi;
    vec3 w = pf * pf * (3. - 2.0 * pf);
    return 	mix(
        		mix(
                	mix(dot(pf - vec3(0, 0, 0), hash33(pi + vec3(0, 0, 0))),
                        dot(pf - vec3(1, 0, 0), hash33(pi + vec3(1, 0, 0))),
                       	w.x),
                	mix(dot(pf - vec3(0, 0, 1), hash33(pi + vec3(0, 0, 1))),
                        dot(pf - vec3(1, 0, 1), hash33(pi + vec3(1, 0, 1))),
                       	w.x),
                	w.z),
        		mix(
                    mix(dot(pf - vec3(0, 1, 0), hash33(pi + vec3(0, 1, 0))),
                        dot(pf - vec3(1, 1, 0), hash33(pi + vec3(1, 1, 0))),
                       	w.x),
                   	mix(dot(pf - vec3(0, 1, 1), hash33(pi + vec3(0, 1, 1))),
                        dot(pf - vec3(1, 1, 1), hash33(pi + vec3(1, 1, 1))),
                       	w.x),
                	w.z),
    			w.y);
}

void main() {
    float noise = pnoise(vec3(randomSeed / vPosition.y) / 2.f);
    vec3 color = vec3(noise) * vec3(.434, .345, .678) + .3;

//   gl_FragColor = vec4((vec3(noise) + vec3(.1)) * 4.f, 1.0);
    gl_FragColor = vec4(color, 1);
}

// vec3 hsv2rgb(vec3 c) {
//     vec3 rgb = clamp(
//         abs(mod(c.x * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0,
//         0.0,
//         1.0
//     );

//     return c.z * mix(vec3(1.0), rgb, c.y);
// }

// void main() {

//     // Generate a different base hue for each seed
//     float baseHue = fract(
//         sin(randomSeed * 12.9898) * 43758.5453
//     );

//     // Spatial noise
//     float noise = pnoise(
//         vPosition.y * vec3(0.8, 0.3, 0.8)
//         + vec3(randomSeed)
//     );

//     // Normalize noise
//     float n = clamp(noise * 0.5 + 0.5, 0.0, 1.0);

//     // Keep colors within a shared palette
//     float hue = fract(baseHue + (n - 0.5) * .55);

//     // Prevent desaturated and excessively dark colors
//     float saturation = mix(0.65, 0.95, n);
//     float brightness = mix(0.65, 0.95, n);

//     vec3 color = hsv2rgb(vec3(
//         hue,
//         saturation,
//         brightness
//     ));

//     gl_FragColor = vec4(color, 1.0);
// }

`;
