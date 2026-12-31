var data = [] 


//kindly implement the alien code in data//   







var str = "LISUFTINERPOCGER"
  var strArr = str.split("")
  var codeArr = []
  for (letter of strArr) {
    for (datum of data) {
      if (datum.letter === letter) {
        var shapeArr = datum.shape
        for (shapeObj of shapeArr) {
          if (shapeObj.shape === "round") {
            var colorArr = shapeObj.color
            for (colorObj of colorArr) {
              if (colorObj.type === "crimson") {
                var legsArr = colorObj.legs
                for (legObj of legsArr) {
                  if (legObj.number === 6) {
                    var handsArr = legObj.hands
                    for (handObj of handsArr) {
                      if (handObj.number === 3) {
                        codeArr.push(handObj.code)
                        break
                      }
                    }
                    break
                  }
                }
                break
              }
            }
            break
          }
        }
        break
      }
    }
  }
  console.log(codeArr.join("_"))