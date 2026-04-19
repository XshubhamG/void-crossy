import * as THREE from "three";
import { Camera } from "./components/Camera";
import { initializePlayer, player } from "./components/Player";
import { initializeMap, map } from "./components/Map";
import { Renderer } from "./components/Renderer";
import { DirectionalLight } from "./components/DirectionalLight";

import "./lib/collectUserInput";
import { animatePlayer } from "./lib/animatePlayer";
import { animateVehicles } from "./lib/animateVehicles";

import "./style.css";
import { hitTest } from "./utils/hitTest";

const scene = new THREE.Scene();
scene.add(player);
scene.add(map);

const ambientLight = new THREE.AmbientLight();
scene.add(ambientLight);

const directionalLight = DirectionalLight();
directionalLight.target = player;
player.add(directionalLight);

const camera = Camera();
player.add(camera);

const scoreDOM = document.getElementById("score");
const resultDOM = document.getElementById("result-container");

initializeGame();

document.querySelector("#retry")?.addEventListener("click", initializeGame);

function initializeGame() {
  initializePlayer();
  initializeMap();

  // Initialize UI
  if (scoreDOM) scoreDOM.innerText = "0";
  if (resultDOM) resultDOM.style.visibility = "hidden";
}

const renderer = Renderer();
renderer.setAnimationLoop(animate);

function animate() {
  animateVehicles();
  animatePlayer();
  hitTest();

  renderer.render(scene, camera);
}
