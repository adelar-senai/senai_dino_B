
export const GAME_CONFIG = {
  groundBottom: 100,

  dino: {
    width: 40,
    height: 40,
    left: 40,
    initialBottom: 100,
    jumpHeight: 220,
    jumpDuration: 210,
    fallDuration: 200,
  },

  obstacle: {
    width: 32,
    height: 45,
    speed: 2,
    interval: 1,
    minGap: 300,
    maxGap: 700,
    maxCount: 3,
    
  },

  frontMountains: {
    speed: 5,
    interval: 20,
    position: "absolute",
    bottom: 102,
    zIndex: 2,
    width: 1774,
    height: 887,
  },

  backMountains: {
    speed: 3,
    interval: 20,
    position: "absolute",
    bottom: 182,
    zIndex: 1,
    width: 1774,
    height: 887,
  },
}


  
