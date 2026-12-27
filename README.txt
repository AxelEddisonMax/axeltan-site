AXEL TAN — PORTFOLIO WEBSITE
============================

HOW TO USE
Unzip into your website folder (replace the old files). Delete the old files you no longer need
(old index.html pages, theme.css, fans.css, look.css, motion.js, fans.js ...). Open index.html.

WHAT TO EDIT
All text, links, games, experience, fan art, social links = data.js  (open it with Notepad).
Pictures live in the  img/  folder. Put your own picture there with the SAME FILE NAME and it
replaces the sample automatically:

  hero-bg.jpg, hero-person.webp, hero-trees-left.webp, hero-trees-right.webp
                 the Home picture is 4 layers (background, you, left trees, right trees).
                 To use a different Home photo, send it to Claude and ask for new layers.
  me.png         your picture with no background (About page + Contact page)
  me2.png        picture that shows when the mouse paints over you (same size as me.png)
  mascot.png     small round face above the menu
  fan1.jpg ... fan6.jpg      fan art           (names are in data.js, change them if you like)
  suit1.jpg ... suit6.jpg    fursuit photos (6 per folder)
  art1.jpg ... art6.jpg      your art (6 per folder)
  about1.png   About photo (furry, no background)   about2.png   picture shown in the small circle (sniper)
  game1.jpg ... game6.jpg, exp1.jpg ... exp4.jpg   pictures the letter badges flip to
  moment1.jpg ... moment9.jpg   the photos that fly from far to near under the portfolio

COMMENTS THAT EVERYONE CAN SEE (free, about 5 minutes, Firebase)
1. Go to https://console.firebase.google.com  and sign in with a Google account.
2. Add project -> any name (e.g. axeltan-site) -> turn Google Analytics off -> Create.
3. Left menu: Build -> Realtime Database -> Create Database -> pick Singapore -> "locked mode" -> Enable.
4. Open the "Rules" tab, delete everything, paste this, then press Publish:

{
  "rules": {
    "comments": {
      ".read": true,
      "$id": {
        ".write": "!data.exists()",
        ".validate": "newData.hasChildren(['name','text','t']) && newData.child('name').isString() && newData.child('name').val().length <= 30 && newData.child('text').isString() && newData.child('text').val().length <= 300"
      }
    }
  }
}

5. Open the "Data" tab. At the top you see an address like
   https://axeltan-site-default-rtdb.asia-southeast1.firebasedatabase.app
   Copy it and paste it between the quotes in data.js:   firebaseUrl: 'PASTE HERE',
6. Done. Anyone who writes a comment will be seen by everybody.
   To delete a bad comment: Firebase -> Realtime Database -> Data -> comments -> click the X next to it.
