SnapExtensions.primitives.set("cst_fromdata(data)",
                              function (x) {
                                  let bubble = new SpriteBubbleMorph();
                                  bubble.bubbleFontIsBold = false;
                                  bubble.bubbleFontSize = 10;
                                  let morph = bubble.dataAsMorph(x);
                                  return new Costume(morph.fullImage(), "morph");
                                  }
                              );
// will add more 
