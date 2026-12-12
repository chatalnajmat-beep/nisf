/* emoje-ai — Cloudflare Worker
 * يرسم الشخصية المدمجة عبر Workers AI (مجاني) — بدون أي مفتاح.
 *   GET  /            → {ok, ai}
 *   POST /ai/merge    → {ok, image(base64 jpeg), mime, prompt}
 * كل طلب يعطي شكلاً جديداً (seed عشوائي).
 */
const H = {
  'access-control-allow-origin': '*',
  'access-control-allow-headers': 'content-type',
  'access-control-allow-methods': 'GET,POST,OPTIONS'
};
const J = (c, o) => new Response(JSON.stringify(o), {
  status: c, headers: { ...H, 'content-type': 'application/json; charset=utf-8' }
});

/* صياغة أدق للإيموجي الشائعة (باقي الإيموجي تُؤخذ من أسماء اليونيكود أدناه) */
const STYLE = {
  '\u{1FA8F}':'shovel','\u{1FADC}':'root vegetable','\u{1FAE9}':'face with bags under eyes',
  '🥸':'disguised face with black fake glasses and big moustache',
  '👑':'golden royal crown','💎':'blue diamond gem','🏆':'gold trophy cup','🔥':'orange flame',
  '👊':'raised fist','✊':'raised fist','🦁':'lion head with mane','🧞':'blue genie','🍌':'banana',
  '😎':'cool face with black sunglasses','🤩':'star struck face','🥳':'party face with hat'
};

/* أسماء كل إيموجي الموقع (616) */
const NAMES = {"©️":"copyright sign variation","®️":"registered sign variation","⁉️":"exclamation question mark variation","⌚":"watch","⌛":"hourglass","⏰":"alarm clock","⏳":"hourglass with flowing sand","☁️":"cloud variation","☂️":"umbrella variation","☄️":"comet variation","☎️":"black telephone variation","☕":"hot beverage","☢️":"radioactive sign variation","☣️":"biohazard sign variation","☮️":"peace symbol variation","☯️":"yin yang variation","☹️":"white frowning face variation","☺️":"white smiling face variation","♈":"aries","♉":"taurus","♊":"gemini","♋":"cancer","♌":"leo","♍":"virgo","♎":"libra","♏":"scorpius","♐":"sagittarius","♑":"capricorn","♒":"aquarius","♓":"pisces","♟️":"black chess pawn variation","♠️":"black spade suit variation","♥️":"black heart suit variation","♨️":"hot springs variation","♻️":"black universal recycling symbol variation","♾️":"permanent paper sign variation","⚓":"anchor","⚖️":"scales variation","⚙️":"gear variation","⚠️":"warning sign variation","⚡":"high voltage sign","⚽":"soccer ball","⚾":"baseball","⛄":"snowman without snow","⛅":"sun behind cloud","⛎":"ophiuchus","⛓️":"chains variation","⛰️":"mountain variation","⛳":"flag in hole","⛸️":"ice skate variation","⛽":"fuel pump","✂️":"black scissors variation","✅":"white heavy check mark","✈️":"airplane variation","✏️":"pencil variation","✒️":"black nib variation","❓":"black question mark ornament","❗":"heavy exclamation mark symbol","❣️":"heavy heart exclamation mark ornament variation","❤️":"heavy black heart variation","❤️‍🩹":"heavy black heart variation adhesive bandage","⭐":"white medium star","🀄":"mahjong tile red dragon","🃏":"playing card black joker","🆒":"squared cool","🆓":"squared free","🆕":"squared new","🆗":"squared ok","🆘":"squared sos","🆙":"squared up with exclamation mark","🌀":"cyclone","🌄":"sunrise over mountains","🌇":"sunset over buildings","🌈":"rainbow","🌊":"water wave","🌋":"volcano","🌌":"milky way","🌍":"earth globe europe-africa","🌚":"new moon with face","🌜":"last quarter moon with face","🌝":"full moon with face","🌞":"sun with face","🌟":"glowing star","🌡️":"thermometer variation","🌧️":"cloud with rain variation","🌩️":"cloud with lightning variation","🌪️":"cloud with tornado variation","🌬️":"wind blowing face variation","🌭":"hot dog","🌮":"taco","🌯":"burrito","🌰":"chestnut","🌱":"seedling","🌲":"evergreen tree","🌳":"deciduous tree","🌴":"palm tree","🌵":"cactus","🌶️":"hot pepper variation","🌷":"tulip","🌸":"cherry blossom","🌹":"rose","🌺":"hibiscus","🌻":"sunflower","🌼":"blossom","🌽":"ear of maize","🌾":"ear of rice","🌿":"herb","🍀":"four leaf clover","🍁":"maple leaf","🍂":"fallen leaf","🍃":"leaf fluttering in wind","🍄":"mushroom","🍅":"tomato","🍇":"grapes","🍈":"melon","🍉":"watermelon","🍊":"tangerine","🍋":"lemon","🍌":"banana","🍍":"pineapple","🍎":"red apple","🍐":"pear","🍒":"cherries","🍓":"strawberry","🍔":"hamburger","🍕":"slice of pizza","🍖":"meat on bone","🍗":"poultry leg","🍘":"rice cracker","🍙":"rice ball","🍚":"cooked rice","🍛":"curry and rice","🍜":"steaming bowl","🍝":"spaghetti","🍞":"bread","🍟":"french fries","🍠":"roasted sweet potato","🍡":"dango","🍢":"oden","🍣":"sushi","🍤":"fried shrimp","🍥":"fish cake with swirl design","🍦":"soft ice cream","🍧":"shaved ice","🍨":"ice cream","🍩":"doughnut","🍪":"cookie","🍫":"chocolate bar","🍬":"candy","🍭":"lollipop","🍮":"custard","🍯":"honey pot","🍰":"shortcake","🍱":"bento box","🍲":"pot of food","🍳":"cooking","🍵":"teacup without handle","🍶":"sake bottle and cup","🍷":"wine glass","🍹":"tropical drink","🍼":"baby bottle","🍽️":"fork and knife with plate variation","🍾":"bottle with popping cork","🍿":"popcorn","🎀":"ribbon","🎁":"wrapped present","🎂":"birthday cake","🎃":"jack-o-lantern","🎆":"fireworks","🎈":"balloon","🎊":"confetti ball","🎓":"graduation cap","🎙️":"studio microphone variation","🎞️":"film frames variation","🎟️":"admission tickets variation","🎠":"carousel horse","🎡":"ferris wheel","🎢":"roller coaster","🎣":"fishing pole and fish","🎤":"microphone","🎧":"headphone","🎨":"artist palette","🎪":"circus tent","🎬":"clapper board","🎭":"performing arts","🎮":"video game","🎯":"direct hit","🎰":"slot machine","🎱":"billiards","🎲":"game die","🎳":"bowling","🎶":"multiple musical notes","🎷":"saxophone","🎸":"guitar","🎹":"musical keyboard","🎺":"trumpet","🎻":"violin","🎾":"tennis racquet and ball","🎿":"ski and ski boot","🏀":"basketball and hoop","🏆":"trophy","🏈":"american football","🏉":"rugby football","🏍️":"racing motorcycle variation","🏎️":"racing car variation","🏏":"cricket bat and ball","🏐":"volleyball","🏑":"field hockey stick and ball","🏒":"ice hockey stick and puck","🏓":"table tennis paddle and ball","🏔️":"snow capped mountain variation","🏕️":"camping variation","🏖️":"beach with umbrella variation","🏚️":"derelict house building variation","🏛️":"classical building variation","🏝️":"desert island variation","🏞️":"national park variation","🏟️":"stadium variation","🏠":"house building","🏰":"european castle","🏵️":"rosette variation","🏸":"badminton racquet and shuttlecock","🏺":"amphora","🐉":"dragon","🐌":"snail","🐍":"snake","🐎":"horse","🐐":"goat","🐔":"chicken","🐙":"octopus","🐚":"spiral shell","🐝":"honeybee","🐞":"lady beetle","🐟":"fish","🐢":"turtle","🐦":"bird","🐧":"penguin","🐨":"koala","🐩":"poodle","🐭":"mouse face","🐮":"cow face","🐯":"tiger face","🐰":"rabbit face","🐱":"cat face","🐳":"spouting whale","🐵":"monkey face","🐶":"dog face","🐷":"pig face","🐸":"frog face","🐺":"wolf face","🐻":"bear face","🐼":"panda face","🐾":"paw prints","👀":"eyes","👁️":"eye variation","👊":"fisted hand sign","👍":"thumbs up sign","👑":"crown","👕":"t-shirt","👗":"dress","👜":"handbag","👟":"athletic shoe","👠":"high-heeled shoe","👣":"footprints","👹":"japanese ogre","👺":"japanese goblin","👻":"ghost","👽":"extraterrestrial alien","👾":"alien monster","👿":"imp","💀":"skull","💋":"kiss mark","💌":"love letter","💍":"ring","💎":"gem stone","💐":"bouquet","💓":"beating heart","💔":"broken heart","💕":"two hearts","💖":"sparkling heart","💗":"growing heart","💘":"heart with arrow","💙":"blue heart","💚":"green heart","💛":"yellow heart","💜":"purple heart","💝":"heart with ribbon","💞":"revolving hearts","💡":"electric light bulb","💥":"collision symbol","💧":"droplet","💩":"pile of poo","💪":"flexed biceps","💫":"dizzy symbol","💬":"speech balloon","💮":"white flower","💯":"hundred points symbol","💸":"money with wings","💻":"personal computer","💾":"floppy disk","💿":"optical disc","📈":"chart with upwards trend","📉":"chart with downwards trend","📊":"bar chart","📏":"straight ruler","📚":"books","📟":"pager","📠":"fax machine","📣":"cheering megaphone","📦":"package","📰":"newspaper","📱":"mobile phone","📴":"mobile phone off","📷":"camera","📺":"television","🔈":"speaker","🔋":"battery","🔌":"electric plug","🔎":"right-pointing magnifying glass","🔒":"lock","🔔":"bell","🔥":"fire","🔬":"microscope","🔮":"crystal ball","🕊️":"dove of peace variation","🕰️":"mantelpiece clock variation","🕳️":"hole variation","🕷️":"spider variation","🖇️":"linked paperclips variation","🖍️":"lower left crayon variation","🖤":"black heart","🖨️":"printer variation","🖼️":"frame with picture variation","🗃️":"card file box variation","🗑️":"wastebasket variation","🗝️":"old key variation","🗣️":"speaking head in silhouette variation","🗯️":"right anger bubble variation","🗳️":"ballot box with ballot variation","🗼":"tokyo tower","🗿":"moyai","😀":"grinning face","😁":"grinning face with smiling eyes","😂":"face with tears of joy","😃":"smiling face with open mouth","😄":"smiling face with open mouth and smiling eyes","😅":"smiling face with open mouth and cold sweat","😆":"smiling face with open mouth and tightly-closed eyes","😇":"smiling face with halo","😈":"smiling face with horns","😉":"winking face","😊":"smiling face with smiling eyes","😋":"face savouring delicious food","😌":"relieved face","😍":"smiling face with heart-shaped eyes","😎":"smiling face with sunglasses","😏":"smirking face","😐":"neutral face","😑":"expressionless face","😒":"unamused face","😓":"face with cold sweat","😔":"pensive face","😕":"confused face","😖":"confounded face","😗":"kissing face","😘":"face throwing a kiss","😙":"kissing face with smiling eyes","😚":"kissing face with closed eyes","😛":"face with stuck-out tongue","😜":"face with stuck-out tongue and winking eye","😝":"face with stuck-out tongue and tightly-closed eyes","😞":"disappointed face","😟":"worried face","😠":"angry face","😡":"pouting face","😢":"crying face","😣":"persevering face","😤":"face with look of triumph","😥":"disappointed but relieved face","😦":"frowning face with open mouth","😧":"anguished face","😨":"fearful face","😩":"weary face","😪":"sleepy face","😫":"tired face","😬":"grimacing face","😭":"loudly crying face","😮":"face with open mouth","😮‍💨":"face with open mouth dash symbol","😯":"hushed face","😰":"face with open mouth and cold sweat","😱":"face screaming in fear","😲":"astonished face","😳":"flushed face","😴":"sleeping face","😵":"dizzy face","😶":"face without mouth","😶‍🌫️":"face without mouth fog variation","😷":"face with medical mask","🙁":"slightly frowning face","🙂":"slightly smiling face","🙂‍↔️":"slightly smiling face left right arrow variation","🙂‍↕️":"slightly smiling face up down arrow variation","🙃":"upside-down face","🙄":"face with rolling eyes","🙈":"see-no-evil monkey","🙌":"person raising both hands in celebration","🙏":"person with folded hands","🚀":"rocket","🚂":"steam locomotive","🚌":"bus","🚕":"taxi","🚗":"automobile","🚚":"delivery truck","🚜":"tractor","🚦":"vertical traffic light","🚧":"construction sign","🚨":"police cars revolving light","🚲":"bicycle","🛋️":"couch and lamp variation","🛍️":"shopping bags variation","🛑":"octagonal sign","🛒":"shopping trolley","🛟":"ring buoy","🛠️":"hammer and wrench variation","🛣️":"motorway variation","🛴":"scooter","🛶":"canoe","🛷":"sled","🛸":"flying saucer","🛹":"skateboard","🛼":"roller skate","🤍":"white heart","🤎":"brown heart","🤐":"zipper-mouth face","🤑":"money-mouth face","🤒":"face with thermometer","🤓":"nerd face","🤔":"thinking face","🤕":"face with head-bandage","🤖":"robot face","🤗":"hugging face","🤠":"face with cowboy hat","🤡":"clown face","🤢":"nauseated face","🤣":"rolling on the floor laughing","🤤":"drooling face","🤥":"lying face","🤧":"sneezing face","🤨":"face with one eyebrow raised","🤩":"grinning face with star eyes","🤪":"grinning face with one large and one small eye","🤫":"face with finger covering closed lips","🤬":"serious face with symbols covering mouth","🤭":"smiling face with smiling eyes and hand covering mouth","🤮":"face with open mouth vomiting","🤯":"shocked face with exploding head","🤷":"shrug","🥀":"wilted flower","🥁":"drum with drumsticks","🥂":"clinking glasses","🥅":"goal net","🥇":"first place medal","🥈":"second place medal","🥉":"third place medal","🥊":"boxing glove","🥋":"martial arts uniform","🥌":"curling stone","🥍":"lacrosse stick and ball","🥎":"softball","🥏":"flying disc","🥐":"croissant","🥑":"avocado","🥒":"cucumber","🥓":"bacon","🥔":"potato","🥕":"carrot","🥗":"green salad","🥘":"shallow pan of food","🥙":"stuffed flatbread","🥛":"glass of milk","🥜":"peanuts","🥝":"kiwifruit","🥞":"pancakes","🥟":"dumpling","🥠":"fortune cookie","🥢":"chopsticks","🥣":"bowl with spoon","🥤":"cup with straw","🥥":"coconut","🥦":"broccoli","🥧":"pie","🥨":"pretzel","🥩":"cut of meat","🥪":"sandwich","🥫":"canned food","🥬":"leafy green","🥭":"mango","🥯":"bagel","🥰":"smiling face with smiling eyes and three hearts","🥱":"yawning face","🥲":"smiling face with tear","🥳":"face with party horn and party hat","🥴":"face with uneven eyes and wavy mouth","🥵":"overheated face","🥶":"freezing face","🥸":"disguised face","🥹":"face holding back tears","🥺":"face with pleading eyes","🦀":"crab","🦁":"lion face","🦂":"scorpion","🦄":"unicorn face","🦇":"bat","🦈":"shark","🦉":"owl","🦊":"fox face","🦋":"butterfly","🦌":"deer","🦔":"hedgehog","🦗":"cricket","🦙":"llama","🦚":"peacock","🦝":"raccoon","🦞":"lobster","🦠":"microbe","🦥":"sloth","🦨":"skunk","🦩":"flamingo","🦪":"oyster","🦴":"bone","🦷":"tooth","🧀":"cheese wedge","🧁":"cupcake","🧂":"salt shaker","🧃":"beverage box","🧄":"garlic","🧅":"onion","🧆":"falafel","🧇":"waffle","🧈":"butter","🧉":"mate drink","🧊":"ice cube","🧋":"bubble tea","🧐":"face with monocle","🧠":"brain","🧡":"orange heart","🧦":"socks","🧩":"jigsaw puzzle piece","🧪":"test tube","🧬":"dna double helix","🧱":"brick","🧲":"magnet","🧳":"luggage","🧵":"spool of thread","🧶":"ball of yarn","🧹":"broom","🧺":"basket","🧼":"bar of soap","🧿":"nazar amulet","🩰":"ballet shoes","🩵":"light blue heart","🩶":"grey heart","🩷":"pink heart","🩸":"drop of blood","🩺":"stethoscope","🪀":"yo-yo","🪁":"kite","🪂":"parachute","🪃":"boomerang","🪄":"magic wand","🪇":"maracas","🪈":"flute","🪐":"ringed planet","🪔":"diya lamp","🪕":"banjo","🪗":"accordion","🪘":"long drum","🪡":"sewing needle","🪤":"mouse trap","🪨":"rock","🪩":"mirror ball","🪫":"low battery","🪭":"folding hand fan","🪲":"beetle","🪳":"cockroach","🪴":"potted plant","🪵":"wood","🪷":"lotus","🪸":"coral","🪹":"empty nest","🪻":"hyacinth","🪿":"goose","🫀":"anatomical heart","🫁":"lungs","🫂":"people hugging","🫐":"blueberries","🫑":"bell pepper","🫒":"olive","🫓":"flatbread","🫔":"tamale","🫕":"fondue","🫖":"teapot","🫗":"pouring liquid","🫘":"beans","🫚":"ginger root","🫛":"pea pod","🫠":"melting face","🫡":"saluting face","🫢":"face with open eyes and hand over mouth","🫣":"face with peeking eye","🫤":"face with diagonal mouth","🫥":"dotted line face","🫦":"biting lip","🫧":"bubbles","🫵":"index pointing at the viewer"};

const norm = e => String(e || '').replace(/\uFE0F/g, '').replace(/\s+/g, '');

function nameOf(e) {
  const raw = String(e || ''), k = norm(raw);
  const hit = STYLE[raw] || STYLE[k] || NAMES[raw] || NAMES[k] || NAMES[k + '\uFE0F'];
  if (hit) return hit;
  /* متتاليات ZWJ: نجمع أسماء الأجزاء */
  if (k.indexOf('\u200D') >= 0) {
    const parts = k.split('\u200D').map(p => NAMES[p] || '').filter(Boolean);
    if (parts.length) return parts.join(' + ');
  }
  return 'the emoji ' + raw;
}

function buildPrompt(emojis, hint) {
  const list = emojis.map(nameOf);
  const d = list.join(', ');
  const extra = hint && String(hint).trim() ? ' Extra requirement: ' + String(hint).trim() + '.' : '';
  return 'A single cute glossy 3D cartoon sticker of ONE character that visually combines these emoji themes: ' + d + '.' +
    ' Merge all their features into one cohesive mascot: add the distinctive parts of each (crown on the head, glasses on the face,' +
    ' the fist as its hand, animal ears, the object it holds, the matching colors).' +
    ' Apple emoji style, smooth plastic 3D shading, soft rim light, bold clean shapes, centered, filling the frame, square.' +
    ' Isolated on a plain pure white background, no ground shadow, no scenery.' + extra +
    ' No text, no letters, no watermark, no border, only one character, not a collage.';
}

export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: H });
    if (u.pathname === '/') return J(200, { ok: true, ai: !!env.AI, emojis: Object.keys(NAMES).length });
    if (u.pathname !== '/ai/merge') return J(404, { ok: false, error: 'not found' });
    if (!env.AI) return J(500, { ok: false, error: 'AI binding missing: add Workers AI binding named AI' });

    let b;
    try { b = await req.json(); } catch { return J(400, { ok: false, error: 'bad json' }); }
    const em = (Array.isArray(b.emojis) ? b.emojis : []).filter(e => typeof e === 'string' && e.length <= 16).slice(0, 3);
    if (!em.length) return J(400, { ok: false, error: 'send emojis' });

    const rnd = Math.floor(Math.random() * 1000000);
    const VARY = ['a different pose and expression', 'a slightly different camera angle',
      'different color accents', 'a different arrangement of the accessories',
      'a different facial expression', 'different proportions'];
    const vary = VARY[rnd % VARY.length] + ' (variation ' + rnd + ')';
    const prompt = buildPrompt(em, b.hint) + ' Give it ' + vary + '.';
    const steps = Math.max(1, Math.min(8, Number(b.steps) || 6));
    try {
      const r = await env.AI.run('@cf/black-forest-labs/flux-1-schnell', {
        prompt: (typeof b.rawPrompt === 'string' && b.rawPrompt.trim() ? b.rawPrompt.trim() : prompt).slice(0, 2000),
        steps: steps
      });
      const img = r && (r.image || (r.result && r.result.image));
      if (!img) return J(502, { ok: false, error: 'no image from model' });
      return J(200, { ok: true, image: img, mime: 'image/jpeg', prompt: prompt });
    } catch (e) {
      const msg = (e && e.message) || String(e);
      const quota = /neuron|daily free|free allocation|quota|3036|429|capacity|rate limit/i.test(msg);
      if (quota) {
        const now = new Date();
        const resetAt = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1, 0, 0, 0);
        return J(429, { ok: false, code: 'QUOTA', resetAt: resetAt, error: msg });
      }
      return J(502, { ok: false, error: msg });
    }
  }
};
