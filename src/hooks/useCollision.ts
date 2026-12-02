import { GAME_CONFIG } from "@/constants/gameConfig";
import { Animated } from "react-native";

type ObstacleData = {
    id: number;
    x: number;
    count: number;
};

const useCollision = (obstacle: ObstacleData[], dinoBottom: Animated.Value) => {
   const dinoLeft = GAME_CONFIG.dino.left
   const dinoRight = GAME_CONFIG.dino.width + dinoLeft
   let dinoY = 0
    dinoBottom.addListener((dados) => {
        dinoY = dados.value
    })
    const dinoTop = dinoY + GAME_CONFIG.dino.height

   obstacle.forEach((obstacle) => {
    const cactoLeft = obstacle.x
    const cactoWidth = obstacle.count * GAME_CONFIG.obstacle.width
    const cactoRight = cactoLeft + cactoWidth
    const cactoBottom = GAME_CONFIG.groundBottom
    const cactTop = cactoBottom + GAME_CONFIG.obstacle.height


   })

}