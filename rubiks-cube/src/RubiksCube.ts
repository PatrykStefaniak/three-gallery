import * as THREE from "three";
import type { axis, listenerConfig } from "./types";

export default class MovementController extends THREE.Object3D {
  private movingGroup = new THREE.Group();
  private piecePositionMultiplier = 1.1;
  private loopTimeout: number | undefined;
  private pieces: THREE.Object3D[] = [];
  private listeners: Record<string, listenerConfig> = {
    ".button-l": [-1, "x", -90],
    ".button-r": [1, "x", 90],
    ".button-t": [1, "y", 90],
    ".button-d": [-1, "y", 90],
    ".button-f": [1, "z", 90],
    ".button-b": [-1, "z", -90],
  };
  private targetRotationQuaternion = new THREE.Quaternion();
  private rotationPromise: Promise<void> | null = null;
  private resolveRotation: () => void = () => {};
  private maxValue: number = 0;

  public smoothTurns = false;

  constructor() {
    super();

    for (let y = -1; y < 2; y++) {
      for (let x = -1; x < 2; x++) {
        for (let z = -1; z < 2; z++) {
          const pieceGroup = new THREE.Group();
          const posX = x * this.piecePositionMultiplier;
          const posY = y * this.piecePositionMultiplier;
          const posZ = z * this.piecePositionMultiplier;

          pieceGroup.position.set(posX, posY, posZ);

          const mesh = new THREE.Mesh(
            new THREE.BoxGeometry(1, 1, 1),
            new THREE.MeshPhysicalMaterial({
              color: "#1c1c1c",
              iridescence: 1,
              iridescenceIOR: 1.5,
            }),
          );

          pieceGroup.add(mesh);
          this.add(pieceGroup);
          this.pieces.push(pieceGroup);
        }
      }
    }

    this.add(this.movingGroup);
  }

  initClassicRubiksCube() {
    this.pieces.forEach((piece) => {
      const piecePos = piece.position;
      const colorStickers = this.createColorStickers(
        piecePos.x,
        piecePos.y,
        piecePos.z,
      );

      colorStickers.length && piece.add(...colorStickers);
    });
  };

  setSmoothTurns(value: boolean) {
    this.smoothTurns = value;
  }

  private createColorStickers(x: number, y: number, z: number) {
    const colorGeometry = new THREE.BoxGeometry(0.9, 0.015, 0.9);
    const result: THREE.Mesh[] = [];

    if (y > 0) {
      const colorT = new THREE.Mesh(
        colorGeometry,
        new THREE.MeshStandardMaterial({ color: "white" }),
      );
      colorT.position.set(0, 0.5, 0);

      result.push(colorT);
    } else if (y < 0) {
      const colorD = new THREE.Mesh(
        colorGeometry,
        new THREE.MeshStandardMaterial({ color: "yellow" }),
      );
      colorD.position.set(0, -0.5, 0);
      result.push(colorD);
    }

    if (z > 0) {
      const colorF = new THREE.Mesh(
        colorGeometry,
        new THREE.MeshStandardMaterial({ color: "red" }),
      );
      colorF.rotateX(THREE.MathUtils.degToRad(90));
      colorF.position.set(0, 0, 0.5);
      result.push(colorF);
    } else if (z < 0) {
      const colorB = new THREE.Mesh(
        colorGeometry,
        new THREE.MeshStandardMaterial({ color: "orange" }),
      );
      colorB.rotateX(THREE.MathUtils.degToRad(-90));
      colorB.position.set(0, 0, -0.5);
      result.push(colorB);
    }

    if (x > 0) {
      const colorL = new THREE.Mesh(
        colorGeometry,
        new THREE.MeshStandardMaterial({ color: "green" }),
      );
      colorL.rotateZ(THREE.MathUtils.degToRad(90));
      colorL.position.set(0.5, 0, 0);
      result.push(colorL);
    } else if (x < 0) {
      const colorR = new THREE.Mesh(
        colorGeometry,
        new THREE.MeshStandardMaterial({ color: "blue" }),
      );
      colorR.rotateZ(THREE.MathUtils.degToRad(-90));
      colorR.position.set(-0.5, 0, 0);
      result.push(colorR);
    }

    return result;
  };

  // private getRandomColor() {
  //   var letters = "0123456789ABCDEF";
  //   var color = "#";
  //   for (var i = 0; i < 6; i++) {
  //     color += letters[Math.floor(Math.random() * 16)];
  //   }
  //   return color;
  // };

  // private lessRandomColor(i: number) {
  //   if (i === -1) {
  //     return "red";
  //   } else if (i === 1) {
  //     return "blue";
  //   } else {
  //     return "green";
  //   }
  // };

  turnSide(
    sidePosition: number,
    axisToCompare: axis,
    rotationDirection: number,
  ) {
    if (this.rotationPromise) {
      return this.rotationPromise;
    }

    this.pieces.forEach((mesh) => {
      if (mesh.position[axisToCompare] === sidePosition) {
        this.movingGroup.attach(mesh);
      }
    });

    const rotationDegree = THREE.MathUtils.degToRad(rotationDirection);
    const vector = new THREE.Vector3(0, 0, 0);

    vector[axisToCompare] = 1;

    this.targetRotationQuaternion.setFromAxisAngle(vector, rotationDegree);
    this.rotationPromise = new Promise<void>((resolve) => {
      this.resolveRotation = resolve;
    });

    return this.rotationPromise;
  };

  addControlListeners() {
    Object.entries(this.listeners).forEach((entry) => {
      const value = entry[1];

      document.querySelector(entry[0])?.addEventListener("click", () => {
        this.turnSide(
          value[0] * this.piecePositionMultiplier,
          value[1],
          value[2],
        );
      });
    });
  }

  startRandomRotation() {
    const loopFn = () => {
      this.loopTimeout = setTimeout(async () => {
        const side =
          this.piecePositionMultiplier * Math.floor(Math.random() * 3 - 1);
        const rotationDirection = Math.floor(Math.random() * 4 + 1) * 90;
        const axisRandom = Math.floor(Math.random() * 3);
        let axis: axis;

        if (axisRandom === 2) {
          axis = "x";
        } else if (axisRandom === 1) {
          axis = "z";
        } else {
          axis = "y";
        }

        await this.turnSide(side, axis, rotationDirection);
        loopFn();
      }, 100);
    };

    loopFn();
  }

  stopRandomRotation() {
    clearTimeout(this.loopTimeout);
  }

  update() {
    if (this.rotationPromise) {
      const difference = this.movingGroup.quaternion.angleTo(
        this.targetRotationQuaternion,
      );

      const rotationSpeed = this.getRotationSpeed(difference);

      this.movingGroup.quaternion.rotateTowards(
        this.targetRotationQuaternion,
        THREE.MathUtils.degToRad(rotationSpeed),
      );

      if (difference < 1e-6) {
        this.resetStatePostRotation();
      }
    }
  }

  private resetStatePostRotation() {
    for (const mesh of [...this.movingGroup.children]) {
      this.attach(mesh);
    }

    this.movingGroup.quaternion.identity();

    this.pieces.forEach((child) => {
      child.position.set(
        parseFloat(child.position.x.toFixed(1)),
        parseFloat(child.position.y.toFixed(1)),
        parseFloat(child.position.z.toFixed(1)),
      );
    });

    this.resolveRotation();
    this.rotationPromise = null;
    this.maxValue = 0;
  }

  private getRotationSpeed(difference: number) {
    if (this.maxValue < difference) {
      this.maxValue = difference;
    }

    let rotationSpeed: number;

    if (this.smoothTurns) {
      rotationSpeed = ((16 * difference) / this.maxValue) * (1 - difference / this.maxValue);
      rotationSpeed = Math.max(rotationSpeed, 0.5);
    } else {
      rotationSpeed = 2;
    }

    return rotationSpeed;
  }
}
