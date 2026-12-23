import * as THREE from "three";
import { FontLoader } from 'three/addons/loaders/FontLoader.js';
import { TextGeometry } from 'three/addons/geometries/TextGeometry.js';
import fontUrl from "./assets/Nanum Pen_Regular.json?url";

export default class Text extends THREE.Object3D {
  private readonly basePosition = new THREE.Vector3();
  private readonly cameraPosition = new THREE.Vector3();
  private readonly cameraDirection = new THREE.Vector3();
  private readonly baseQuaternion: THREE.Quaternion;
  private readonly horizontalAxis = new THREE.Vector3();
  private readonly verticalAxis = new THREE.Vector3();
  private readonly offset = new THREE.Vector3();
  private readonly textCenter = new THREE.Vector3();
  private readonly rollQuaternion = new THREE.Quaternion();
  private group?: THREE.Group;

  constructor(camera: THREE.Camera) {
    super();

    this.baseQuaternion = camera.getWorldQuaternion(new THREE.Quaternion());
    camera.getWorldPosition(this.cameraPosition);
    camera.getWorldDirection(this.cameraDirection);
    this.basePosition
      .copy(this.cameraPosition)
      .addScaledVector(this.cameraDirection, 12);
    this.horizontalAxis.set(1, 0, 0).applyQuaternion(this.baseQuaternion);
    this.verticalAxis.set(0, 1, 0).applyQuaternion(this.baseQuaternion);

    const loader = new FontLoader();
    const config = {
      size: 1,
      depth: 0.2,
      bevelEnabled: true,
      bevelThickness: .05,
      bevelSize: .02,
    };

    loader.load(fontUrl, (font) => {
      const topText = new TextGeometry('Happy 빼빼로 day to my', {
        font,
        ...config,
      });
      const bottomText = new TextGeometry('bootiful 승유!!', {
        font,
        ...config,
      });

      const material = new THREE.MeshStandardMaterial({
        color: "#ed62fc",
      });

      const content = new THREE.Group();
      const topTextMesh = new THREE.Mesh(topText, material);
      const bottomTextMesh = new THREE.Mesh(bottomText, material);

      topTextMesh.position.set(-2.5, 1.4, 0);

      content.add(topTextMesh, bottomTextMesh);
      content.updateMatrixWorld(true);
      new THREE.Box3().setFromObject(content).getCenter(this.textCenter);
      content.position.sub(this.textCenter);

      const group = new THREE.Group();
      group.position.copy(this.basePosition);
      group.quaternion.copy(this.baseQuaternion);
      group.add(content);

      this.group = group;
      this.add(group);
    });
  }

  update(elapsedTime: number) {
    if (!this.group) {
      return;
    }

    const horizontalOffset = Math.sin(elapsedTime * 1.4) * 0.12;
    const verticalOffset = Math.sin(elapsedTime * 2.1) * 0.1;
    const roll = Math.sin(elapsedTime * 1.6) * 0.045;

    this.offset
      .copy(this.horizontalAxis)
      .multiplyScalar(horizontalOffset)
      .addScaledVector(this.verticalAxis, verticalOffset);

    this.group.position.copy(this.basePosition).add(this.offset);
    this.group.quaternion
      .copy(this.baseQuaternion)
      .multiply(this.rollQuaternion.setFromAxisAngle(new THREE.Vector3(0, 0, 1), roll));
  }
}