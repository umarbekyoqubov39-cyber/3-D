/**
 * Loads a real 3D model (GLB/GLTF) for a person, e.g. from a photogrammetry
 * or head-scan workflow. Supports meshopt-compressed files (gltfpack -cc),
 * so models can stay small. The model is normalised to a standard height
 * and stands directly on the studio floor (no plinth or pedestal).
 *
 * people.js:  model: { src: '/models/<id>.glb', height: 1.85, rotationY: 0 }
 */
import { Box3, Group, Vector3 } from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';


export async function buildModelSubject({ model, onProgress }) {
  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);

  const gltf = await loader.loadAsync(model.src, (e) => {
    if (e.lengthComputable) onProgress?.(e.loaded / e.total);
  });

  const root = gltf.scene;
  const box = new Box3().setFromObject(root);
  const size = box.getSize(new Vector3());
  const scale = (model.height || 1.85) / (size.y || 1);
  root.scale.setScalar(scale);
  root.rotation.y = model.rotationY || 0;

  // Re-centre: feet on the floor, centred horizontally.
  const fitted = new Box3().setFromObject(root);
  const center = fitted.getCenter(new Vector3());
  root.position.x -= center.x;
  root.position.z -= center.z;
  root.position.y -= fitted.min.y;

  const group = new Group();
  group.name = `model:${model.src}`;
  group.add(root);

  group.userData.kind = 'model';
  return group;
}
