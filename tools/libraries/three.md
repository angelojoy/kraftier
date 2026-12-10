# Three.js

**In one line:** Puts 3D on a web page.
**Think of it like:** A tiny 3D studio inside the browser: objects, lights and a camera.

## Use it when
- You want a 3D object, scene or background that people can spin or scroll through.

## Skip it when
- A flat image or a video would do the same job. 3D makes pages heavier.

## Install
```bash
npm install three
```
In React, many people add `@react-three/fiber` too.

## Tiny example
```js
import * as THREE from "three";

const scene = new THREE.Scene();
const cube = new THREE.Mesh(new THREE.BoxGeometry(), new THREE.MeshNormalMaterial());
scene.add(cube);
```

**Made by:** mrdoob and contributors · **License:** MIT · **Link:** [threejs.org](https://threejs.org)
