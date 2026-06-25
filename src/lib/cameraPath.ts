import * as THREE from 'three';

// Camera spline path through the facility
export const CAMERA_POSITIONS = [
  new THREE.Vector3(0, 2, 30),     // Exterior - looking at gate
  new THREE.Vector3(0, 2, 15),     // Passing through gate
  new THREE.Vector3(0, 3, 0),      // Control Center (dome hub)
  new THREE.Vector3(-15, 3, -5),   // Corridor to AI Wing
  new THREE.Vector3(-25, 3, -10),  // Inside AI Lab
  new THREE.Vector3(-15, 3, -15),  // Corridor connecting AI → Software
  new THREE.Vector3(0, 3, -20),    // Software Systems Wing
  new THREE.Vector3(10, 2, -30),   // Down to Infrastructure Core
  new THREE.Vector3(20, 2, -25),   // Infrastructure Core center
  new THREE.Vector3(25, 3, -15),   // Corridor to Robotics
  new THREE.Vector3(30, 4, -5),    // Robotics Hangar entrance
  new THREE.Vector3(35, 4, 0),     // Hangar center — blueprint
  new THREE.Vector3(32, 4, 5),     // Hangar — competition exhibits
  new THREE.Vector3(28, 3, 10),    // Trophy Hall
  new THREE.Vector3(22, 3, 12),    // Trophy Hall exit
  new THREE.Vector3(15, 3, 14),    // Achievement Corridor
  new THREE.Vector3(8, 3, 15),     // Achievement Corridor continues
  new THREE.Vector3(0, 15, 0),     // Observation Deck — HIGH UP
];

export const cameraPath = new THREE.CatmullRomCurve3(CAMERA_POSITIONS, false, 'catmullrom', 0.5);

// Camera lookAt targets — what the camera focuses on at each waypoint
export const LOOKAT_POSITIONS = [
  new THREE.Vector3(0, 2, 0),      // Look at gate
  new THREE.Vector3(0, 3, 0),      // Look at Control Center
  new THREE.Vector3(0, 3, -2),     // Look around hub
  new THREE.Vector3(-20, 3, -8),   // Look into AI Wing
  new THREE.Vector3(-25, 3, -12),  // Look deeper into AI Lab
  new THREE.Vector3(-10, 3, -18),  // Transition look
  new THREE.Vector3(0, 3, -22),    // Look into Software Wing
  new THREE.Vector3(15, 2, -28),   // Look toward Infrastructure
  new THREE.Vector3(22, 2, -22),   // Look at Infra center
  new THREE.Vector3(28, 3, -10),   // Look toward Robotics
  new THREE.Vector3(33, 4, -2),    // Look at Hangar entrance
  new THREE.Vector3(35, 4, 2),     // Look at blueprint
  new THREE.Vector3(30, 4, 8),     // Look at competition area
  new THREE.Vector3(25, 3, 12),    // Look through Trophy Hall
  new THREE.Vector3(18, 3, 13),    // Look at Trophy exit
  new THREE.Vector3(12, 3, 15),    // Look down corridor
  new THREE.Vector3(5, 3, 15),     // Achievement end
  new THREE.Vector3(0, 0, 0),      // Look down at facility (aerial)
];

export const lookAtPath = new THREE.CatmullRomCurve3(LOOKAT_POSITIONS, false, 'catmullrom', 0.5);
