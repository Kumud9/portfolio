import {forwardRef} from "react";

/**
 * Layered anime-style Chibi Kenjaku character with independent facial expressions,
 * sitting/running/jumping/finale poses, articulated arms, swaying hair,
 * and hinged head-cap brain reveal.
 */
const KenjakuChibi=forwardRef(function KenjakuChibi({
 expression="smirk", // "smirk" | "grin" | "smile" | "laugh"
 pose="sit",         // "sit" | "idle" | "run" | "crouch" | "air" | "land" | "finale"
 facing=1,           // 1 = facing right, -1 = facing left
 front=false,        // true = turned directly toward visitor
 openAmt=0,          // 0..1 smooth head-cap lift & brain reveal
 hairSway=0,         // subtle dynamic sway angle during jumps/runs
 runPhase=0,         // 0..1 cyclic stride phase driven by scroll progress
 waving=false,       // true = raises left hand waving hi & smiling
},ref){
 const isLaugh=expression==="laugh";
 const isSmile=expression==="smile"||(waving&&!isLaugh);
 const isGrin=expression==="grin";
 const isSit=pose==="sit";
 const isRun=pose==="run";
 const isFinale=pose==="finale"||openAmt>0.05;
 const flipX=front?1:facing;

 // Cyclic stride & bob for scroll-synced running
 const stride=isRun?Math.sin(runPhase*Math.PI*2):0;
 const runBob=isRun?Math.abs(Math.cos(runPhase*Math.PI*2))*-5:0;
 const bodyShiftY=isSit?14:runBob;
 const bodyLean=isRun?7:0;

 // Smoothly articulated arm & cap transforms for the final brain-reveal transformation
 const capX=-24*openAmt;
 const capY=-30*openAmt;
 const capRot=-24*openAmt;

 // Interpolate raised right arm from shoulder (62,122) -> hand gripping cap at (30,52)
 const handX=46+(30-46)*openAmt;
 const handY=146+(52-146)*openAmt;
 const elbowX=42+(24-42)*openAmt;
 const elbowY=132+(98-132)*openAmt;
 const sleeveTipX=40+(48-40)*openAmt;
 const sleeveTipY=148+(104-148)*openAmt;

 return (
  <div ref={ref} className="kenjaku-wrap" aria-hidden="true">
   <svg
    viewBox="0 0 180 225"
    className="kenjaku-svg"
    style={{overflow:"visible"}}
   >
    <defs>
     <linearGradient id="kj-hair" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#262c3d"/>
      <stop offset="45%" stopColor="#161924"/>
      <stop offset="100%" stopColor="#0b0d14"/>
     </linearGradient>
     <linearGradient id="kj-skin" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#f8dccb"/>
      <stop offset="100%" stopColor="#ebc0aa"/>
     </linearGradient>
     <linearGradient id="kj-robe" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#242c44"/>
      <stop offset="55%" stopColor="#181d2e"/>
      <stop offset="100%" stopColor="#0e121f"/>
     </linearGradient>
     <linearGradient id="kj-kesa" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#41513e"/>
      <stop offset="100%" stopColor="#2b3629"/>
     </linearGradient>
     <linearGradient id="kj-gold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#b0904b"/>
      <stop offset="100%" stopColor="#7d622b"/>
     </linearGradient>
     <linearGradient id="kj-brain" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#fae3ed"/>
      <stop offset="65%" stopColor="#efc3d7"/>
      <stop offset="100%" stopColor="#d99cb8"/>
     </linearGradient>
     <radialGradient id="kj-aura" cx="50%" cy="52%" r="50%">
      <stop offset="0%" stopColor="rgba(121,91,255,0.48)"/>
      <stop offset="55%" stopColor="rgba(116,217,255,0.16)"/>
      <stop offset="100%" stopColor="rgba(121,91,255,0)"/>
     </radialGradient>
    </defs>

    {/* Subtle cursed-energy aura behind Kenjaku during run/jump/finale */}
    <ellipse
     cx="90"
     cy="134"
     rx={isFinale?68:46}
     ry={isFinale?74:52}
     fill="url(#kj-aura)"
     opacity={isFinale?0.95:pose==="air"||isRun?0.72:0.32}
    />

    {/* Ground contact shadow */}
    <ellipse
     cx="90"
     cy="210"
     rx={pose==="air"?22:isSit||pose==="crouch"||pose==="land"?38:32}
     ry={pose==="air"?4.5:7}
     fill="rgba(5,7,13,0.72)"
    />

    {/* Character body group (flips horizontally for left/right card orientation) */}
    <g transform={`translate(90,0) scale(${flipX},1) translate(-90,0) translate(0,${bodyShiftY}) rotate(${bodyLean}, 90, 155)`}>
     {/* Back flowing long black hair (sways independently during jumps & runs) */}
     <g transform={`rotate(${isRun?-14+stride*4:hairSway}, 90, 96)`}>
      <path
       d="M58 84 C44 108, 30 132, 22 146 C34 146, 44 141, 51 135 C42 150, 35 162, 32 172 C46 167, 56 157, 63 145 L117 145 C124 157, 134 167, 148 172 C145 162, 138 150, 129 135 C136 141, 146 146, 158 146 C150 132, 136 108, 122 84 Z"
       fill="url(#kj-hair)"
       stroke="#090b10"
       strokeWidth="2.4"
       strokeLinejoin="round"
      />
      {/* Hair sheen */}
      <path
       d="M54 114 C46 128, 38 138, 32 142 M126 114 C134 128, 142 138, 148 142"
       stroke="#323a52"
       strokeWidth="2"
       strokeLinecap="round"
       fill="none"
       opacity="0.7"
      />
     </g>

     {/* Feet & Lower Hakama (Sitting perched vs Running stride vs Standing/Jumping) */}
     {isSit?(
      <g>
       {/* Seated wide folded hakama base resting on the card ledge */}
       <path
        d="M54 156 L44 188 Q68 197 90 193 Q112 197 136 188 L126 156 Z"
        fill="#141928"
        stroke="#090b10"
        strokeWidth="2.4"
        strokeLinejoin="round"
       />
       <path d="M68 164 L60 189 M112 164 L120 189" stroke="#090b10" strokeWidth="1.6" opacity="0.65"/>
       {/* Tucked chibi feet peeking forward on the ledge */}
       <g transform="translate(-8, -7)">
        <path d="M66 188 L64 198 Q73 201 82 198 L81 188 Z" fill="#eef3fa" stroke="#0b0e16" strokeWidth="2"/>
        <ellipse cx="73" cy="199" rx="11.5" ry="4.5" fill="#8f7238" stroke="#0b0e16" strokeWidth="1.8"/>
        <path d="M65 198 Q73 191 81 198" fill="none" stroke="#851d2b" strokeWidth="2.5" strokeLinecap="round"/>
       </g>
       <g transform="translate(8, -7)">
        <path d="M99 188 L98 198 Q107 201 116 198 L114 188 Z" fill="#eef3fa" stroke="#0b0e16" strokeWidth="2"/>
        <ellipse cx="107" cy="199" rx="11.5" ry="4.5" fill="#8f7238" stroke="#0b0e16" strokeWidth="1.8"/>
        <path d="M99 198 Q107 191 115 198" fill="none" stroke="#851d2b" strokeWidth="2.5" strokeLinecap="round"/>
       </g>
      </g>
     ):(
      <g>
       {/* Left foot (pumps during run) */}
       <g transform={`rotate(${isRun?stride*28:0}, 76, 176)`}>
        <path d="M68 184 L66 202 Q74 205 82 202 L82 184 Z" fill="#eef3fa" stroke="#0b0e16" strokeWidth="2"/>
        <ellipse cx="74" cy="204" rx="11" ry="4" fill="#8f7238" stroke="#0b0e16" strokeWidth="1.8"/>
        <path d="M66 203 Q74 195 82 203" fill="none" stroke="#851d2b" strokeWidth="2.6" strokeLinecap="round"/>
       </g>
       {/* Right foot (opposite phase during run) */}
       <g transform={`rotate(${isRun?-stride*28:0}, 104, 176)`}>
        <path d="M98 184 L98 202 Q106 205 114 202 L112 184 Z" fill="#eef3fa" stroke="#0b0e16" strokeWidth="2"/>
        <ellipse cx="106" cy="204" rx="11" ry="4" fill="#8f7238" stroke="#0b0e16" strokeWidth="1.8"/>
        <path d="M98 203 Q106 195 114 203" fill="none" stroke="#851d2b" strokeWidth="2.6" strokeLinecap="round"/>
       </g>
       {/* Lower hakama pleats */}
       <path
        d="M60 156 L54 190 Q72 195 88 190 L90 176 L92 190 Q108 195 126 190 L120 156 Z"
        fill="#141928"
        stroke="#090b10"
        strokeWidth="2.4"
        strokeLinejoin="round"
       />
       <path d="M71 162 L69 189 M109 162 L111 189" stroke="#090b10" strokeWidth="1.6" opacity="0.65"/>
      </g>
     )}

     {/* Torso: Dark navy traditional kimono + white inner V-collar */}
     <path
      d="M61 118 Q90 112 119 118 L125 162 Q90 168 55 162 Z"
      fill="url(#kj-robe)"
      stroke="#090b10"
      strokeWidth="2.4"
      strokeLinejoin="round"
     />
     {/* White V-collar */}
     <path
      d="M75 115 L90 132 L105 115 L99 113 L90 124 L81 113 Z"
      fill="#eff4fb"
      stroke="#090b10"
      strokeWidth="1.8"
      strokeLinejoin="round"
     />
     {/* Kimono lapel wrap */}
     <path d="M74 116 L95 138 M106 116 L84 140" stroke="#0b0e16" strokeWidth="2.2" strokeLinecap="round"/>

     {/* Olive & gold-trimmed Buddhist kesa apron panel */}
     <path
      d="M67 142 L113 142 L118 175 Q90 180 62 175 Z"
      fill="url(#kj-kesa)"
      stroke="url(#kj-gold)"
      strokeWidth="3.5"
      strokeLinejoin="round"
     />
     <path d="M67 142 L113 142 L118 175 Q90 180 62 175 Z" fill="none" stroke="#090b10" strokeWidth="1.6" strokeLinejoin="round"/>
     <path d="M90 144 L90 176 M65 158 L115 158" stroke="url(#kj-gold)" strokeWidth="2.6"/>

     {/* Diagonal gold-ochre shoulder sash & knot */}
     <path
      d="M107 115 L72 146 L79 151 L115 120 Z"
      fill="url(#kj-gold)"
      stroke="#090b10"
      strokeWidth="1.8"
      strokeLinejoin="round"
     />
     <ellipse cx="75" cy="147" rx="6.5" ry="4.5" fill="url(#kj-gold)" stroke="#090b10" strokeWidth="1.8"/>

     {/* Left sleeve (viewer's right — raises & waves hi when clicked, otherwise rests/swings) */}
     {waving?(
      <g className="kenjaku-wave-arm" style={{transformOrigin:"118px 122px"}}>
       {/* Raised forearm & kimono cuff */}
       <path
        d="M118 122 Q138 112 145 86 L138 83 Q130 104 114 116 Z"
        fill="url(#kj-skin)"
        stroke="#090b10"
        strokeWidth="2.1"
        strokeLinejoin="round"
       />
       <path
        d="M116 117 Q138 115 142 96 Q131 116 115 135 Z"
        fill="url(#kj-robe)"
        stroke="#090b10"
        strokeWidth="2.3"
        strokeLinejoin="round"
       />
       <path d="M120 124 Q128 120 135 117" stroke="#9e8040" strokeWidth="2.2" fill="none" strokeLinecap="round"/>
       {/* Open waving chibi hand */}
       <ellipse cx="143" cy="80" rx="6.5" ry="7.5" fill="url(#kj-skin)" stroke="#090b10" strokeWidth="2"/>
       <path d="M139 76 L138 71 M143 74 L143 69 M147 76 L149 72" stroke="#090b10" strokeWidth="1.7" strokeLinecap="round"/>
      </g>
     ):(
      <g transform={`rotate(${pose==="air"?-24:isRun?-stride*24:isFinale?8:0}, 116, 122)`}>
       <path
        d="M115 118 Q138 122 142 148 Q128 156 114 146 Z"
        fill="url(#kj-robe)"
        stroke="#090b10"
        strokeWidth="2.4"
        strokeLinejoin="round"
       />
       {/* Thin ochre cord tied around upper left sleeve (Ref 1 detail) */}
       <path d="M120 131 Q130 130 139 133" stroke="#9e8040" strokeWidth="2.4" fill="none" strokeLinecap="round"/>
       <circle cx="139" cy="133" r="1.8" fill="#9e8040" stroke="#090b10" strokeWidth="1"/>
       {(isFinale||isRun)&&(
        <circle cx="123" cy="150" r="6" fill="url(#kj-skin)" stroke="#090b10" strokeWidth="2"/>
       )}
      </g>
     )}

     {/* Right sleeve & hand (viewer's left — folded in idle/sit, pumps in run, raises to hold head cap in finale) */}
     {pose==="air"||isRun?(
      <g transform={`rotate(${isRun?stride*24:28}, 64, 124)`}>
       <path
        d="M65 118 Q42 122 38 148 Q52 156 66 146 Z"
        fill="url(#kj-robe)"
        stroke="#090b10"
        strokeWidth="2.4"
        strokeLinejoin="round"
       />
       <circle cx="48" cy="149" r="6.5" fill="url(#kj-skin)" stroke="#090b10" strokeWidth="2"/>
      </g>
     ):(
      <g>
       {/* Raised forearm & hand gripping the lifted cap (Ref 2) */}
       {openAmt>0.02&&(
        <path
         d={`M61 122 Q${elbowX} ${elbowY} ${handX+4} ${handY+12} L${handX+10} ${handY+15} Q${sleeveTipX} ${sleeveTipY} 65 138 Z`}
         fill="url(#kj-skin)"
         stroke="#090b10"
         strokeWidth="2.2"
         strokeLinejoin="round"
        />
       )}
       {/* Wide draped kimono sleeve */}
       <path
        d={`M64 118 Q${elbowX-4} ${elbowY-6} ${handX+2} ${handY+22} Q${sleeveTipX} ${sleeveTipY+8} 66 144 Z`}
        fill="url(#kj-robe)"
        stroke="#090b10"
        strokeWidth="2.4"
        strokeLinejoin="round"
       />
      </g>
     )}

     {/* Crossed sleeves fold when calm/idle/sitting (Ref 1 signature silhouette) */}
     {pose!=="air"&&!isRun&&!isFinale&&!waving&&(
      <path
       d="M58 134 Q90 144 122 134 Q118 149 90 151 Q62 149 58 134 Z"
       fill="#1b2234"
       stroke="#090b10"
       strokeWidth="2.2"
       strokeLinejoin="round"
      />
     )}

     {/* Neck */}
     <rect x="81" y="106" width="18" height="14" rx="5" fill="#e6b79f" stroke="#090b10" strokeWidth="2"/>

     {/* HEAD BASE (Ears with gauges, face, and lower forehead) */}
     <g>
      {/* Left & Right Ears + Black Circular Gauges */}
      <g>
       <ellipse cx="47" cy="90" rx="7" ry="10" fill="url(#kj-skin)" stroke="#090b10" strokeWidth="2.2"/>
       <circle cx="47" cy="95" r="3.4" fill="#10131c" stroke="#090b10" strokeWidth="1.2"/>
       <circle cx="46" cy="94" r="1" fill="#4f5973"/>
       <ellipse cx="133" cy="90" rx="7" ry="10" fill="url(#kj-skin)" stroke="#090b10" strokeWidth="2.2"/>
       <circle cx="133" cy="95" r="3.4" fill="#10131c" stroke="#090b10" strokeWidth="1.2"/>
       <circle cx="132" cy="94" r="1" fill="#4f5973"/>
      </g>

      {/* Stylized Pastel Brain (revealed smoothly as the top cap lifts!) */}
      <g opacity={openAmt>0.02?1:0}>
       {/* Clean interior rim of lower head */}
       <ellipse cx="90" cy="68" rx="40" ry="11" fill="#d9dfe8" stroke="#090b10" strokeWidth="2"/>
       {/* Soft pastel brain dome */}
       <path
        d="M52 67 C50 48, 66 36, 90 36 C114 36, 130 48, 128 67 Q90 73 52 67 Z"
        fill="url(#kj-brain)"
        stroke="#6e4b5c"
        strokeWidth="2.1"
       />
       {/* Cute stylized brain folds */}
       <path
        d="M62 56 Q68 46 77 51 M78 44 Q88 39 95 46 M103 50 Q113 45 119 56 M66 63 Q72 58 76 63 M104 63 Q110 58 115 62"
        stroke="#c98aa6"
        strokeWidth="1.9"
        strokeLinecap="round"
        fill="none"
       />
       {/* Iconic little grinning mouth on the brain (Ref 2 signature detail!) */}
       <path
        d="M80 57 Q90 54 100 57 Q99 64 90 64 Q81 64 80 57 Z"
        fill="#fffdf8"
        stroke="#4f3340"
        strokeWidth="1.8"
        strokeLinejoin="round"
       />
       <path d="M84 56.5 L84 62.5 M88 56 L88 63 M92 56 L92 63 M96 56.5 L96 62.5" stroke="#4f3340" strokeWidth="1.2"/>
      </g>

      {/* Main face contour (chin, cheeks, and side hair locks below cut line) */}
      <path
       d="M49 68 C47 88, 53 108, 70 116 Q90 124 110 116 C127 108, 133 88, 131 68 Q90 72 49 68 Z"
       fill="url(#kj-skin)"
       stroke="#090b10"
       strokeWidth="2.4"
       strokeLinejoin="round"
      />
      {/* Cheek shading */}
      <ellipse cx="62" cy="98" rx="6" ry="3.2" fill="#e59c8a" opacity={isLaugh||isSmile?0.45:0.25}/>
      <ellipse cx="118" cy="98" rx="6" ry="3.2" fill="#e59c8a" opacity={isLaugh||isSmile?0.45:0.25}/>

      {/* Side temple hair framing the face */}
      <path
       d="M49 68 C47 78, 48 86, 52 92 C53 82, 54 74, 56 68 Z M131 68 C133 78, 132 86, 128 92 C127 82, 126 74, 124 68 Z"
       fill="url(#kj-hair)"
       stroke="#090b10"
       strokeWidth="1.8"
      />

      {/* FACIAL EXPRESSIONS (animated independently) */}
      {isLaugh?(
       /* Signature mischievous laugh (Ref 2) */
       <g>
        {/* Creased amused brows */}
        <path d="M61 77 Q70 72 79 78" stroke="#090b10" strokeWidth="2.3" strokeLinecap="round" fill="none"/>
        <path d="M101 78 Q110 72 119 77" stroke="#090b10" strokeWidth="2.3" strokeLinecap="round" fill="none"/>
        {/* Squinted laughing eyes */}
        <path d="M61 88 Q70 81 79 88" stroke="#090b10" strokeWidth="3.2" strokeLinecap="round" fill="none"/>
        <path d="M101 88 Q110 81 119 88" stroke="#090b10" strokeWidth="3.2" strokeLinecap="round" fill="none"/>
        <path d="M64 91 Q70 89 76 91 M104 91 Q110 89 116 91" stroke="#b88470" strokeWidth="1.3" strokeLinecap="round" fill="none"/>
        {/* Anime nose tick */}
        <path d="M89 95 L91 98" stroke="#b88470" strokeWidth="1.8" strokeLinecap="round"/>
        {/* Wide open laughing mouth with teeth & tongue */}
        <path
         d="M71 102 Q90 99 109 102 C108 115, 99 119, 90 119 C81 119, 72 115, 71 102 Z"
         fill="#541b28"
         stroke="#090b10"
         strokeWidth="2.2"
         strokeLinejoin="round"
        />
        <path d="M74 102 Q90 100 106 102 L104 106 Q90 105 76 106 Z" fill="#ffffff"/>
        <path d="M79 113 Q90 107 101 113 Q96 118 90 118 Q84 118 79 113 Z" fill="#d96b7a"/>
        <path d="M78 115 Q90 117 102 115" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" fill="none"/>
       </g>
      ):isSmile?(
       /* Warm cheerful greeting smile when clicked ("Satoru") */
       <g>
        <path d="M61 76 Q70 72 79 77" stroke="#090b10" strokeWidth="2.2" strokeLinecap="round" fill="none"/>
        <path d="M101 77 Q110 72 119 76" stroke="#090b10" strokeWidth="2.2" strokeLinecap="round" fill="none"/>
        <path d="M61 88 Q70 80 79 88" stroke="#090b10" strokeWidth="3" strokeLinecap="round" fill="none"/>
        <path d="M101 88 Q110 80 119 88" stroke="#090b10" strokeWidth="3" strokeLinecap="round" fill="none"/>
        <path d="M89 95 L91 98" stroke="#b88470" strokeWidth="1.8" strokeLinecap="round"/>
        <path d="M75 103 Q90 115 105 103 Q100 113 90 113 Q80 113 75 103 Z" fill="#ffffff" stroke="#090b10" strokeWidth="2" strokeLinejoin="round"/>
       </g>
      ):(
       /* Calm scheming / running & airborne grin expression (Ref 1) */
       <g>
        {/* Brows */}
        <path d="M61 78 Q70 75 79 79" stroke="#090b10" strokeWidth="2.2" strokeLinecap="round" fill="none"/>
        <path d="M101 79 Q110 75 119 78" stroke="#090b10" strokeWidth="2.2" strokeLinecap="round" fill="none"/>
        {/* Half-lidded anime eyes */}
        <g>
         <path d="M61 86 Q70 84 79 86 L78 93 Q70 95 62 93 Z" fill="#f7f9fc" stroke="#090b10" strokeWidth="1.8"/>
         <circle cx="71" cy="89.5" r="4.2" fill="#5e6582"/>
         <circle cx="71" cy="89.5" r="2" fill="#090b10"/>
         <circle cx="69.2" cy="87.8" r="1.4" fill="#ffffff"/>
         <path d="M60 85.5 Q70 82.5 80 85.5" stroke="#090b10" strokeWidth="2.8" strokeLinecap="round" fill="none"/>
        </g>
        <g>
         <path d="M101 86 Q110 84 119 86 L118 93 Q110 95 102 93 Z" fill="#f7f9fc" stroke="#090b10" strokeWidth="1.8"/>
         <circle cx="109" cy="89.5" r="4.2" fill="#5e6582"/>
         <circle cx="109" cy="89.5" r="2" fill="#090b10"/>
         <circle cx="107.2" cy="87.8" r="1.4" fill="#ffffff"/>
         <path d="M100 85.5 Q110 82.5 120 85.5" stroke="#090b10" strokeWidth="2.8" strokeLinecap="round" fill="none"/>
        </g>
        {/* Nose tick */}
        <path d="M89 96 L91 99" stroke="#b88470" strokeWidth="1.8" strokeLinecap="round"/>
        {/* Mouth: sly smirk or active grin */}
        {isGrin?(
         <path d="M77 104 Q90 109 103 103 Q99 112 90 112 Q81 112 77 104 Z" fill="#ffffff" stroke="#090b10" strokeWidth="2" strokeLinejoin="round"/>
        ):(
         <path d="M79 106 Q91 110 102 104" stroke="#090b10" strokeWidth="2.2" strokeLinecap="round" fill="none"/>
        )}
       </g>
      )}

      {/* REMOVABLE TOP HEAD CAP (Forehead stitches, top-knot bun & signature loose strand) */}
      <g transform={`translate(${capX}, ${capY}) rotate(${capRot}, 90, 62)`}>
       {/* Subtle inner cap rim visible only when lifted */}
       {openAmt>0.05&&(
        <ellipse cx="90" cy="69" rx="39" ry="9" fill="#d9dfe8" stroke="#090b10" strokeWidth="2"/>
       )}
       {/* Forehead skin band above the stitch line */}
       <path
        d="M49 68 C50 52, 65 40, 90 40 C115 40, 130 52, 131 68 Q90 71 49 68 Z"
        fill="url(#kj-skin)"
        stroke="#090b10"
        strokeWidth="2.3"
       />
       {/* Hairline & crown hair */}
       <path
        d="M48 67 C46 43, 64 29, 90 29 C116 29, 134 43, 132 67 C127 56, 118 49, 90 49 C62 49, 53 56, 48 67 Z"
        fill="url(#kj-hair)"
        stroke="#090b10"
        strokeWidth="2.4"
        strokeLinejoin="round"
       />
       {/* Top-knot bun (Ref 1) */}
       <ellipse cx="90" cy="24" rx="14" ry="9.5" fill="url(#kj-hair)" stroke="#090b10" strokeWidth="2.3"/>
       <path d="M81 29 Q90 27 99 29" stroke="#2c3347" strokeWidth="2" strokeLinecap="round" fill="none"/>
       {/* Signature loose hair strand hanging down over right side of face (Ref 1 & Ref 2!) */}
       <path
        d="M111 45 C117 61, 117 86, 110 107 C114 91, 122 72, 117 47 Z"
        fill="url(#kj-hair)"
        stroke="#090b10"
        strokeWidth="1.8"
        strokeLinejoin="round"
       />
       {/* Forehead horizontal scar + stitches */}
       <path d="M53 65 Q90 67 127 65" stroke="#2a161a" strokeWidth="1.8" fill="none"/>
       {[58,66,74,82,90,98,106,114,122].map(x=>(
        <line key={x} x1={x} y1={62} x2={x} y2={69} stroke="#2a161a" strokeWidth="1.6" strokeLinecap="round"/>
       ))}
      </g>

      {/* Raised hand gripping outer rim of lifted cap (layered in front of cap) */}
      {pose!=="air"&&!isRun&&openAmt>0.04&&(
       <g>
        <circle cx={handX} cy={handY} r="7" fill="url(#kj-skin)" stroke="#090b10" strokeWidth="2.1"/>
        <path d={`M${handX-3} ${handY-2} Q${handX+1} ${handY-4} ${handX+4} ${handY}`} stroke="#c8947d" strokeWidth="1.3" fill="none"/>
       </g>
      )}
     </g>
    </g>

    {/* Playful anime sparkles & laugh accents in finale pose */}
    {isFinale&&(
     <g fill="none" strokeLinecap="round">
      <path d="M148 56 L156 56 M152 52 L152 60" stroke="#74D9FF" strokeWidth="2.2"/>
      <path d="M26 78 L32 78 M29 75 L29 81" stroke="#c084fc" strokeWidth="2"/>
      <path d="M144 82 Q153 77 156 85 M149 90 Q157 87 158 94" stroke="#74D9FF" strokeWidth="1.8" opacity="0.85"/>
     </g>
    )}
   </svg>
  </div>
 );
});

export default KenjakuChibi;
