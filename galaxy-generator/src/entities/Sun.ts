import * as THREE from "three";

export default class Sun extends THREE.Object3D {

  constructor() {
    super();

    const sun = new THREE.PointLight("white", 5, 0, 0);
    sun.position.setScalar(0);

    const sunMesh = new THREE.Mesh(
      new THREE.SphereGeometry(1),
      // new THREE.MeshBasicMaterial({ color: "red" })
      new THREE.ShaderMaterial({
        uniforms: {
          uCore: { value: new THREE.Color("#fff2a6") },
          uEdge: { value: new THREE.Color("#ff4000") },
        },
        vertexShader: /* glsl */ `
          varying vec3 vNormal;
          varying vec3 vView;
          void main() {
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            vNormal = normalize(normalMatrix * normal);
            vView = normalize(-mv.xyz);
            gl_Position = projectionMatrix * mv;
          }
        `,
        fragmentShader: /* glsl */ `
          uniform vec3 uCore;
          uniform vec3 uEdge;
          varying vec3 vNormal;
          varying vec3 vView;
          void main() {
            float facing = clamp(dot(normalize(vNormal), normalize(vView)), 0.0, 1.0);
            vec3 col = mix(uEdge, uCore, pow(facing, 0.6));
            gl_FragColor = vec4(col, 1.0);
          }
        `,
      })
    );

    this.add(sun, sunMesh);
  }
}