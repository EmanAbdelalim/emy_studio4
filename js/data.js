/* Store data: categories, colors, shipping fees and the product list */

var CATS = ["Crochet Plushies","Keychains","Pipe-Cleaner Flowers"];
var HEX = {"Lavender":"#c9b3e6","Pink":"#f2b8c6","Baby blue":"#b9d6ec","Purple":"#8e5cc0","Blue":"#8fb8e8","Brown":"#6b4a35","Yellow":"#f3d66b","Green":"#9bb35a"};
var SHIP = {"Cairo":60,"Giza":60,"Alexandria":80,"Other governorates":100};
var P = [
 {id:"bunny",n:"Bunny Plushie",c:0,p:250,b:"Best Seller",mo:1,img:"bunny-pink-strawberry",d:"A soft, huggable bunny crocheted by hand in smooth yarn, with a gentle embroidered face and floppy ears made for cuddles.",col:{"Lavender":"bunny-purple-dress","Pink":"bunny-pink-strawberry","Baby blue":"bunny-blue-hoodie"},size:["Small","Medium","Large"],mat:"Soft yarn, polyester fiberfill, safety-secured features.",h:"Small: about 20 cm. Medium and large sizes available."},
 {id:"pup",n:"Fluffy Cloud Pup",c:0,p:200,b:"New",mo:1,img:"plush-white-pup-tilted",d:"A cloud-soft white pup with floppy ears, made from fluffy velvet yarn and finished with little blue bows.",size:["Medium","Large"],mat:"Velvet yarn, polyester fiberfill.",h:"About 25 cm."},
 {id:"spidey",n:"Little Spidey Plushie",c:0,p:150,b:"New",mo:1,img:"doll-little-spidey",d:"A tiny hero doll in a red hooded suit, sitting with his own crochet web.",size:["Small"],mat:"Cotton yarn, polyester fiberfill.",h:"About 12 cm."},
 {id:"turtle",n:"Little Turtle",c:0,p:200,img:"turtles-group",d:"A tiny sea turtle in chenille velvet yarn, soft enough to hold all day.",col:{"Purple":"turtle-purple","Pink":"turtle-pink","Blue":"turtle-blue"},size:["Small"],mat:"Chenille velvet yarn, polyester fiberfill.",h:"About 15 cm long."},
 {id:"cow",n:"Mini Cow Keychain",c:1,p:100,img:"keychain-cows-group",d:"A mini crochet cow with berry horns, ready to hang on your keys or bag.",col:{"Pink":"keychain-cow-pink","Purple":"keychain-cow-purple","Brown":"keychain-cow-brown","Yellow":"keychain-cow-yellow","Blue":"keychain-cow-blue","Green":"keychain-cow-green","Lavender":"keychain-cow-lavender"},mat:"Cotton yarn, safety eyes, metal keyring.",h:"About 8 cm."},
 {id:"butterfly",n:"Butterfly Charm",c:1,p:70,b:"Best Seller",img:"butterfly-charms-set",d:"A crochet butterfly with little flower tassels, made for bags and zippers.",mat:"Cotton yarn.",h:"About 10 cm with tassels."},
 {id:"jelly",n:"Jellyfish Charm",c:1,p:100,img:"jellyfish-group",d:"A curly-tentacled jellyfish with sparkly beads that sways when you walk.",col:{"Blue":"jellyfish-blue","Pink":"jellyfish-pink","Purple":"jellyfish-purple"},mat:"Cotton yarn, acrylic beads.",h:"About 14 cm."},
 {id:"spideykey",n:"Little Spidey Bag Charm",c:1,p:150,img:"keychain-spidey-backpack",d:"A tiny upside-down hero hanging from a crochet web.",mat:"Cotton yarn.",h:"About 12 cm."},
 {id:"tulip",n:"Soft Tulip Bouquet",c:2,p:300,b:"New",img:"pipecleaner-bouquet-blue-pink",d:"A bouquet of pipe-cleaner tulips, daisies and a lily, wrapped like a real one and made to last.",mat:"Pipe cleaners, wrapping paper, ribbon.",h:"About 35 cm."},
 {id:"lily",n:"Pink Lily Bouquet",c:2,p:150,img:"pipecleaner-bouquet-pink-lily",d:"A pink lily with tulips and soft greenery in blush wrapping.",mat:"Pipe cleaners, wrapping paper, ribbon.",h:"About 35 cm."},
 {id:"lotus",n:"Lotus Garden Lamp",c:2,p:500,mo:1,img:"pipecleaner-lamp-lotus-garden",d:"A glowing lotus hanging from a vine arch over a little flower garden.",mat:"Pipe cleaners, fairy lights.",h:"About 30 cm."},
 {id:"golden",n:"Golden Lily Lamp",c:2,p:350,mo:1,img:"pipecleaner-lamp-golden-lily",d:"A glowing golden lily with purple details, a little flower garden and a butterfly at its base.",mat:"Pipe cleaners, fairy lights.",h:"About 30 cm."},
];
