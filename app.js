const EX=[
/* ---------- L0 ---------- */
{l:'l0',id:'quad',t:'A. Quadratic equation',q:String.raw`Solve \(2x^2-3x-5=0\) using the discriminant.`,p:[['x₁ (larger root)',2.5],['x₂ (smaller root)',-1]],s:String.raw`\(D=b^2-4ac=9+40=49\), so \(x=\frac{3\pm7}{4}\): \(x_1=2.5\), \(x_2=-1\).`},
{l:'l0',id:'inter',t:'B. Intersection problem (Lab01, ex. 12)',q:String.raw`The falling line \(h=-2t+100\) and the curve \(h=-t^2+3t+106\) intersect for a positive \(t\). Find that \(t\) and the common height.`,p:[['t',6],['h',88]],s:String.raw`Set them equal: \(-2t+100=-t^2+3t+106\Rightarrow t^2-5t-6=0\). \(D=49\), \(t=\frac{5\pm7}{2}\): \(t=6\) or \(t=-1\). Keep \(t=6\); then \(h=-12+100=88\).`},
{l:'l0',id:'conv',t:'C. Angle conversion',q:String.raw`Convert 150° to radians, \(\frac{3\pi}{4}\) to degrees and 2 rad to degrees.`,p:[['150° in rad',2.61799,0.001],['3π/4 in degrees',135],['2 rad in degrees',114.59156]],s:String.raw`\(150\cdot\frac{\pi}{180}=\frac{5\pi}{6}\approx2.61799\) · \(\frac{3\pi}{4}\cdot\frac{180}{\pi}=135^\circ\) · \(2\cdot\frac{180}{\pi}\approx114.59156^\circ\)`},
/* ---------- L1 ---------- */
{l:'l1',id:'ass01',fig:{P:{A:[0,0],C:[60,0],B:[60,40]},s:{b:'60',a:'40',c:'?'},g:{A:'α ?',B:'β ?'},r:'C',k:['a','b'],u:['c','A','B']},t:'Ass01 · Right triangle with legs 60 (horizontal) and 40 (vertical)',q:String.raw`The right angle is at C. Angle \(\alpha\) is at A (left end of the leg of 60), \(\beta\) is at B (the top). Find the hypotenuse, \(\tan\alpha\), \(\tan\beta\), and both angles in degrees and radians.`,p:[['hypotenuse',72.11103],['tan α',0.66667,0.001],['tan β',1.5],['α (degrees)',33.69007],['α (rad)',0.588,0.002],['β (degrees)',56.30993],['β (rad)',0.98279,0.002]],s:String.raw`Hypotenuse \(=\sqrt{60^2+40^2}=\sqrt{5200}\approx72.11103\). \(\tan\alpha=\frac{40}{60}=\frac23\), \(\tan\beta=\frac{60}{40}=1.5\).<br>\(\alpha=\arctan\frac23\approx33.69007^\circ\approx0.58800\) rad; \(\beta=90^\circ-\alpha\approx56.30993^\circ\approx0.98279\) rad.`},
{l:'l1',id:'arc',fig:{P:{A:[0,0],B:[50,0],C:[18.12,46.6]},s:{b:'50',c:'50',a:'|BC| ?'},g:{A:'α',B:'β',C:'γ'},k:['b','c'],u:['a','A','B'],arc:1},t:'Lab02 ex. 2 · Circular arc',q:String.raw`B and C lie on a circle with centre A and radius 50. The arc BC has length 60. Find \(\alpha\) (at A), \(\beta\) (at B, equal to \(\gamma\)) in radians, and \(|BC|\).`,p:[['α (rad)',1.2],['β = γ (rad)',0.9708,0.002],['|BC|',56.46425]],s:String.raw`\(\alpha=\frac{\ell}{r}=\frac{60}{50}=1.2\) rad. ABC is isosceles (AB = AC = radius), so \(\beta=\gamma=\frac{\pi-1.2}{2}\approx0.97080\). Law of Cosines: \(|BC|^2=50^2+50^2-2\cdot50\cdot50\cos1.2\Rightarrow|BC|\approx56.46425\).`},
{l:'l1',id:'sonic',t:'Lab02 · Sonic loop',q:String.raw`The loop has radius 100. Sonic starts at A, the lowest point (straight below the centre C). After travelling 52.36 along the loop he is at B. Find angle ACB in radians and degrees, and the horizontal and vertical distance between A and B.`,p:[['angle (rad)',0.5236,0.001],['angle (degrees)',30,0.1],['horizontal distance',50,0.05],['vertical distance',13.39746,0.02]],s:String.raw`Angle \(=\frac{52.36}{100}=0.5236\) rad \(=30^\circ\). Horizontal: \(100\sin30^\circ=50\). Vertical: \(100-100\cos30^\circ=100(1-\frac{\sqrt3}{2})\approx13.40\).`},
{l:'l1',id:'frog',fig:{P:{A:[0,0],B:[240,0],C:[240,80]},n:{A:'frog',B:'',C:'block'},s:{c:'240',a:'80',b:'jump ?'},g:{A:'angle ?'},r:'B',k:['a','c'],u:['b','A']},t:'Lab02 · Frog',q:String.raw`The frog jumps in a straight line onto a block of height 80; the horizontal distance between the centres is 240. Find the jump length and the jump angle.`,p:[['jump length',252.98221],['angle (rad)',0.32175,0.001],['angle (degrees)',18.43495]],s:String.raw`\(\sqrt{240^2+80^2}\approx252.98221\). Angle \(=\arctan\frac{80}{240}\approx0.32175\) rad \(\approx18.43495^\circ\).`},
{l:'l1',id:'loc',fig:{P:{C:[0,0],B:[8,0],A:[4.596,3.857]},s:{a:'a = 8',b:'b = 6',c:'c = ?'},g:{C:'40°'},k:['a','b','C'],u:['c']},t:'Law of Cosines + area',q:String.raw`\(a=8\), \(b=6\), \(\gamma=40^\circ\) (the angle between them). Find \(c\) and the area.`,p:[['c',5.1439],['area',15.4269]],s:String.raw`\(c^2=64+36-96\cos40^\circ\approx26.46\Rightarrow c\approx5.14390\). Area \(=\frac12\cdot8\cdot6\sin40^\circ\approx15.42690\).`},
{l:'l1',id:'sss',fig:{P:{A:[0,0],B:[9,0],C:[5.333,5.963]},s:{a:'7',b:'8',c:'9'},g:{C:'γ ?'},k:['a','b','c'],u:['C']},t:'Angle from three sides',q:String.raw`A triangle has sides 7, 8 and 9. Find the angle opposite the side of 9, in degrees.`,p:[['γ (degrees)',73.39845]],s:String.raw`\(\cos\gamma=\frac{7^2+8^2-9^2}{2\cdot7\cdot8}=\frac{32}{112}\Rightarrow\gamma\approx73.39845^\circ\).`},
{l:'l1',id:'tube',t:'Lab02 · Through a tube',q:String.raw`A device at height \(h=5\) measures two angles to the horizontal: \(\beta=51.34^\circ\) towards the foot of the tube and \(\alpha=36.87^\circ\) towards the top edge E of the tube entrance (the entrance is perpendicular to the flat terrain). Use \(\tan\beta=1.25\), \(\tan\alpha=0.75\). Find \(|AD|\) (horizontal distance to the tube), \(|DE|\) and the diameter \(d\).`,p:[['|AD|',4],['|DE|',3],['d',2]],s:String.raw`\(|AD|=\frac{h}{\tan\beta}=\frac{5}{1.25}=4\). \(|DE|=|AD|\tan\alpha=4\cdot0.75=3\). \(d=h-|DE|=2\).`},
/* ---------- L2 ---------- */
{l:'l2',id:'ass02',t:'Ass02 · Pythagorean identity',q:String.raw`\(\sin\theta=\frac35\) and \(90^\circ<\theta<180^\circ\). Find the exact values of \(\cos\theta\) and \(\tan\theta\).`,p:[['cos θ',-0.8],['tan θ',-0.75]],s:String.raw`\(\cos^2\theta=1-\frac{9}{25}=\frac{16}{25}\Rightarrow\cos\theta=\pm\frac45\). In Q2 cosine is negative: \(\cos\theta=-\frac45\), \(\tan\theta=\frac{3/5}{-4/5}=-\frac34\).`},
{l:'l2',id:'exact',t:'Exact values (no calculator!)',q:String.raw`Give \(\sin120^\circ\), \(\cos135^\circ\), \(\tan210^\circ\), \(\sin(-60^\circ)\), \(\cos300^\circ\). Type them exactly, e.g. <code>sqrt(3)/2</code>.`,p:[['sin 120°',0.86603,0.001],['cos 135°',-0.70711,0.001],['tan 210°',0.57735,0.001],['sin(−60°)',-0.86603,0.001],['cos 300°',0.5,0.001]],s:String.raw`\(\frac{\sqrt3}{2}\), \(-\frac{\sqrt2}{2}\), \(\frac{\sqrt3}{3}\) (Q3: tan positive), \(-\frac{\sqrt3}{2}\), \(\frac12\).`},
{l:'l2',id:'oppcomp',t:'Lab03 · Opposite and complementary angles',q:String.raw`a) \(\sin\alpha+\sin\beta\) when \(\alpha,\beta\) are opposite angles. b) \(\sin^2\alpha+\sin^2\beta\) when they are complementary. c) \(\cos^2\alpha+\cos^2\beta\) when they are complementary.`,p:[['a)',0],['b)',1],['c)',1]],s:String.raw`a) 0, since \(\sin(-\alpha)=-\sin\alpha\). b) 1: \(\sin\beta=\cos\alpha\), so it is \(\sin^2\alpha+\cos^2\alpha\). c) 1, same reasoning.`},
{l:'l2',id:'clock',t:'Lab03 · Clock',q:String.raw`A stopwatch of diameter 16 starts with its arm pointing up and makes a full turn in 1 minute. After 10 s, find the angle \(\sigma\) swept, and the horizontal and vertical distance from the centre S to the arm tip T2.`,p:[['σ (degrees)',60],['horizontal',6.9282],['vertical',4]],s:String.raw`\(\sigma=360^\circ\cdot\frac{10}{60}=60^\circ\). The angle is measured from the vertical, so horizontal \(=8\sin60^\circ\approx6.93\), vertical \(=8\cos60^\circ=4\).`},
{l:'l2',id:'tank',t:'Lab03 · Tank wars',q:String.raw`The tank is a rectangle with A(3, 2), AB = DC = 1.5, AD = BC = 1. AB points along the gun, whose slope is \(\tan\alpha=0.6\). D lies "below" AB, perpendicular to it. Find B, D and C.`,p:[['B x',4.28624],['B y',2.77174],['D x',3.5145],['D y',1.14251],['C x',4.80074],['C y',1.91425]],s:String.raw`\(\alpha=\arctan0.6\approx30.96^\circ\).<br>\(B=(3+1.5\cos\alpha,\;2+1.5\sin\alpha)\approx(4.29,\,2.77)\)<br>\(D=(3+\sin\alpha,\;2-\cos\alpha)\approx(3.51,\,1.14)\)<br>\(C=B+(D-A)\approx(4.80,\,1.91)\)`},
{l:'l2',id:'inv',t:'Inverse functions (in degrees)',q:String.raw`\(\arcsin\frac12\), \(\arccos(-\frac12)\), \(\arctan(-1)\), \(\arccos0\).`,p:[['arcsin(1/2)',30],['arccos(−1/2)',120],['arctan(−1)',-45],['arccos(0)',90]],s:String.raw`30° (π/6), 120° (2π/3), −45° (−π/4), 90° (π/2). Each comes from the restricted range of the inverse function.`},
/* ---------- L3 ---------- */
{l:'l3',id:'balt',t:'Mock Q1 · Baltimore’s meteo (6 pts)',q:String.raw`Monthly temperatures behave sinusoidally: the minimum is 32 °F in January (x = 1), the maximum 77 °F in July (x = 7), the period is 12 months. Find \(h(x)=r\sin(\omega x+\theta)+c\) and estimate December (x = 12).`,p:[['r',22.5],['c',54.5],['ω',0.5236,0.001],['θ',-2.0944,0.002],['h(12)',35.01443,0.05]],s:String.raw`\(r=\frac{77-32}{2}=22.5\), \(c=32+22.5=54.5\), \(\omega=\frac{2\pi}{12}\). The curve crosses the midline going up at \(x_0=4\) (April), so \(\theta=-\frac{2\pi}{12}\cdot4=-\frac{2\pi}{3}\).<br>\(h(x)=22.5\sin\!\left(\frac{2\pi}{12}x-\frac{2\pi}{3}\right)+54.5\); \(h(12)=54.5-22.5\cdot\frac{\sqrt3}{2}\approx35.0\,^\circ F\).`},
{l:'l3',id:'read',t:'Lab04 §1.1.1 · Read the coefficients',q:String.raw`A sine graph oscillates between 0 and 6, has period 8 and crosses its midline going up at x = 4.`,p:[['r',3],['c',3],['ω',0.7854,0.001],['θ',-3.14159,0.002]],s:String.raw`\(r=3\), \(c=3\), \(\omega=\frac{2\pi}{8}=\frac{\pi}{4}\), \(\theta=-\frac{\pi}{4}\cdot4=-\pi\): \(f(x)=3\sin(\frac{\pi}{4}x-\pi)+3\).`},
{l:'l3',id:'analyse',t:'Analyse f(x) = 3 sin(2x − π/2) + 1',q:String.raw`Give the amplitude, the period, the range and the first positive root.`,p:[['amplitude',3],['period',3.14159,0.002],['range min',-2],['range max',4],['first positive root',0.61548,0.002]],s:String.raw`\(r=3\), \(T=\frac{2\pi}{2}=\pi\), range \([1-3,1+3]=[-2,4]\).<br>Roots: \(\sin(2x-\frac{\pi}{2})=-\frac13\Rightarrow2x-\frac{\pi}{2}=\arcsin(-\frac13)\approx-0.33984\Rightarrow x\approx0.61548\) (the other branch gives \(x\approx2.52611\)).`},
{l:'l3',id:'plat',t:'Lab04 · Moving platform',q:String.raw`A platform moves horizontally between x = 2 and x = 12 with pulsation \(\frac{2\pi}{10}\), starting in the middle and moving right. Write \(x(t)\) and evaluate it at \(t=2.5\).`,p:[['amplitude r',5],['midline c',7],['ω',0.62832,0.001],['x(2.5)',12]],s:String.raw`\(x(t)=5\sin\left(\frac{2\pi}{10}t\right)+7\); \(x(2.5)=5\sin\frac{\pi}{2}+7=12\). In GeoGebra: <code>P=(x(t),5)</code> with slider t from 0 to 10, Repeat: Increasing.`},
{l:'l3',id:'atan2',t:'atan2 in degrees',q:String.raw`GeoGebra’s <code>atan2d(y, x)</code>. Give atan2d(1, −1), atan2d(−1, −1) and atan2d(0, −1).`,p:[['atan2d(1,−1)',135],['atan2d(−1,−1)',-135],['atan2d(0,−1)',180]],s:String.raw`135° (Q2), −135° (Q3), 180°. Plain \(\arctan(y/x)\) would give 45° for both (−1,−1) and (1,1), which is why games use atan2.`},
/* ---------- L4 ---------- */
{l:'l4',id:'arrows',t:'Ass04 · Vectors as arrows',q:String.raw`On the grid: AB from A(6,3) to B(9,4) · CD from C(9,2) to D(6,2) · EF from E(1,3) to F(4,4) · GH from G(1,1) to H(3,3) · IJ from I(1,4) to J(2,5) · KL from K(3,1) to L(5,1). Find the lengths and classify.`,p:[['‖AB‖',3.16228,0.001],['‖CD‖',3],['‖GH‖',2.82843,0.001],['‖IJ‖',1.41421,0.001],['‖KL‖',2],{k:'equal vectors',o:['AB & EF','GH & IJ','CD & KL'],a:'AB & EF'},{k:'parallel, not equal',o:['AB & EF','GH & IJ','CD & KL'],a:'GH & IJ'},{k:'antiparallel',o:['AB & EF','GH & IJ','CD & KL'],a:'CD & KL'}],s:String.raw`Components: AB = (3,1), CD = (−3,0), EF = (3,1), GH = (2,2), IJ = (1,1), KL = (2,0).<br>Lengths: √10, 3, √10, 2√2, √2, 2. Equal: AB = EF. Parallel: GH = 2·IJ. Antiparallel: CD = −1.5·KL.`},
{l:'l4',id:'gun',t:'Mock Q2 · Gun unit vector (7 pts)',q:String.raw`\(\vec s(t)=\vec a+t\,\vec{AB}\) with A(−3, 12), B(13, 15) and \(t=\frac13\). Compute stepwise \(\hat s=\frac{\vec{OS}}{\|\vec{OS}\|}\).`,p:[['AB x',16],['AB y',3],['OS x',2.33333,0.001],['OS y',13],['‖OS‖',13.20774,0.001],['ŝ x',0.17666,0.0005],['ŝ y',0.98427,0.0005]],s:String.raw`\(\vec{AB}=\vec b-\vec a=(16,3)\); \(\vec{OS}=(-3,12)+\frac13(16,3)=(\frac73,13)\).<br>\(\|\vec{OS}\|=\sqrt{\frac{49}{9}+169}=\frac{\sqrt{1570}}{3}\approx13.20774\).<br>\(\hat s=\left(\frac{7}{\sqrt{1570}},\frac{39}{\sqrt{1570}}\right)\approx(0.17666,\,0.98427)\).`},
{l:'l4',id:'hero',t:'Lab05 · Hero displacements',q:String.raw`The hero starts at S(2, 1) and moves by \(\vec d_1=(-5,1)\), \(\vec d_2=(0,3)\), \(\vec d_3=(2,0)\), \(\vec d_4=(5,1)\). Find the end point E, the total travelled distance and the final distance to S.`,p:[['E x',4],['E y',6],['travelled distance',15.19804,0.01],['distance to start',5.38516,0.005]],s:String.raw`\(\sum\vec d=(2,5)\Rightarrow E=(4,6)\). Travelled: \(\sqrt{26}+3+2+\sqrt{26}=5+2\sqrt{26}\approx15.198\). Distance: \(\|\vec{SE}\|=\sqrt{29}\approx5.385\).`},
{l:'l4',id:'treasure',t:'Lab05 · Which team wins?',q:String.raw`The treasure is at T(4, 2). The forces start at T and end at (8, 2), (−2, 3) and (1, −1) for teams A, B, C. Find the resultant.`,p:[['r x',-5],['r y',-2],['‖r‖',5.38516,0.005],{k:'winning camp',o:['A','B','C'],a:'C'}],s:String.raw`\(\vec a=(4,0)\), \(\vec b=(-6,1)\), \(\vec c=(-3,-3)\Rightarrow\vec r=(-5,-2)\), \(\|\vec r\|=\sqrt{29}\approx5.39\). The treasure goes to camp C.`},
{l:'l4',id:'decomp',t:'Trigonometric decomposition',q:String.raw`A vector has length 2 and angle 30°. Give its components and those of the perpendicular vector of the same length (rotated counterclockwise).`,p:[['x',1.73205,0.001],['y',1],['perpendicular x',-1],['perpendicular y',1.73205,0.001]],s:String.raw`\((2\cos30^\circ,2\sin30^\circ)=(\sqrt3,1)\); rotated 90° CCW: \((-y,x)=(-1,\sqrt3)\).`},
/* ---------- L5 ---------- */
{l:'l5',id:'fire',t:'Mock Q3 · City fireworks (GeoGebra part)',q:String.raw`A fuse is launched from the origin at 70 m/s and 75°, and explodes at its highest point. Use \(g=9.80665\). Find the time to the explosion, the explosion height and the horizontal displacement (5 decimals).`,p:[['t (s)',6.89479,0.0005],['y_max (m)',233.095,0.001],['Δx (m)',124.91524,0.001]],s:String.raw`\(v_{0x}=70\cos75^\circ\), \(v_{0y}=70\sin75^\circ\).<br>\(v=v_0+at\) with \(v=0\): \(t=\frac{70\sin75^\circ}{9.80665}\approx6.89479\) s.<br>\(v^2=v_0^2+2a\Delta y\): \(\Delta y=\frac{(70\sin75^\circ)^2}{2\cdot9.80665}\approx233.09500\) m.<br>\(\Delta x=70\cos75^\circ\cdot t\approx124.91524\) m.`},
{l:'l5',id:'ash',t:'Ass05 · Ash Ketchum',q:String.raw`He walks 4 m East, 2 m South, 4 m West and 2 m North, in 24 s total.`,p:[['‖displacement‖ (m)',0],['distance (m)',12],['average speed (m/s)',0.5],['‖velocity‖ (m/s)',0]],s:String.raw`He ends where he started: displacement = zero vector, distance = 12 m. Velocity = 0, average speed = 12/24 = 0.5 m/s.`},
{l:'l5',id:'runner',t:'Ass05 · Runner',q:String.raw`In 3.00 s the runner goes from \(x_1=50.0\) m to \(x_2=30.5\) m. What is the velocity?`,p:[['v (m/s)',-6.5]],s:String.raw`\(v=\frac{30.5-50.0}{3.00}=-6.5\) m/s: the minus sign means the motion is towards −x.`},
{l:'l5',id:'plane',t:'Ass05 · Airplane trip',q:String.raw`620 km due East, then 440 km South-East, then 550 km at 53° South of West. Find the total displacement magnitude and its angle measured from East (counterclockwise positive).`,p:[['magnitude (km)',960.84,1],['angle (degrees)',-51.35,0.2]],s:String.raw`(620, 0) + 440(cos(−45°), sin(−45°)) + 550(cos 233°, sin 233°) = (600.13, −750.38). Magnitude ≈ 961 km, angle = atan2 ≈ −51.3°, i.e. 51.3° South of East.`},
{l:'l5',id:'basic',t:'Lab06 · Three quick ones (g = 9.8)',q:String.raw`(1) A car slows from 15 m/s to 5 m/s in 5 s. (2) A car accelerates from rest at 2 m/s² across a 30 m intersection. (3) A ball is thrown upward at 15 m/s.`,p:[['(1) a (m/s²)',-2],['(2) t (s)',5.47723,0.02],['(3) y_max (m)',11.47959,0.06],['(3) time in the air (s)',3.06122,0.02]],s:String.raw`(1) \(a=\frac{5-15}{5}=-2.0\). (2) \(30=\frac12\cdot2t^2\Rightarrow t=\sqrt{30}\approx5.48\) s. (3) \(y_{max}=\frac{15^2}{2\cdot9.8}\approx11.5\) m; time \(=2\cdot\frac{15}{9.8}\approx3.06\) s.`},
{l:'l5',id:'cliff',t:'Lab06 · Driving off a cliff',q:String.raw`A motorcycle leaves a 50.0 m cliff horizontally and lands 90.0 m from its base. How fast did it leave? (g = 9.8)`,p:[['v (m/s)',28.17446,0.1]],s:String.raw`Vertical: \(50=\frac12\cdot9.8\,t^2\Rightarrow t\approx3.194\) s. Horizontal: \(v=\frac{90}{3.194}\approx28.2\) m/s.`},
{l:'l5',id:'banana',t:'Lab06 · Let’s go bananas',q:String.raw`A banana is launched from the ground at 20 m/s and 37° (g = 9.8). Find the maximum height, the flight time, the range and the velocity components at the top.`,p:[['y_max (m)',7.39146,0.06],['flight time (s)',2.45639,0.02],['range (m)',39.23517,0.2],['v_x at top (m/s)',15.97271,0.05],['v_y at top (m/s)',0]],s:String.raw`\(v_{0y}=20\sin37^\circ\approx12.04\), \(v_{0x}\approx15.97\). \(y_{max}=\frac{12.04^2}{19.6}\approx7.39\) m (the official sheet says 7.35, rounding sin 37° ≈ 0.6). \(t=\frac{2\cdot12.04}{9.8}\approx2.46\) s, range \(\approx39.2\) m. At the top \(\vec v=(15.97,0)\), \(\vec a=(0,-9.8)\).`},
{l:'l5',id:'bball',t:'Lab06 · Basket ball',q:String.raw`A ball leaves the hand at 35° and must reach a ring 30 m away horizontally and 1.8 m higher (g = 9.8). Find the initial speed and the travel time.`,p:[['v₀ (m/s)',18.5,0.1],['t (s)',1.98,0.02]],s:String.raw`From x: \(t=\frac{30}{v_0\cos35^\circ}\). Substitute in \(1.8=v_0\sin35^\circ\,t-4.9t^2\) and solve: \(v_0\approx18.51\) m/s, \(t\approx1.98\) s (the solution PDF corrects the 18.3 / 2.0 printed in the lab text).`},
/* ---------- L6 ---------- */
{l:'l6',id:'norm',t:'Ass07 · Normalising',q:String.raw`Normalise \(\vec a=(3,2)\) and \(\vec b=(-2,3,1)\).`,p:[['â x',0.83205,0.0005],['â y',0.5547,0.0005],['b̂ x',-0.53452,0.0005],['b̂ y',0.80178,0.0005],['b̂ z',0.26726,0.0005]],s:String.raw`\(\hat a=\frac{(3,2)}{\sqrt{13}}\approx(0.83205,0.55470)\); \(\hat b=\frac{(-2,3,1)}{\sqrt{14}}\approx(-0.53452,0.80178,0.26726)\).`},
{l:'l6',id:'dots',t:'Ass07 · Dot products',q:String.raw`\(\vec a=(-8,9)\), \(\vec b=(0,2)\), \(\vec c=(-6,1)\), \(\vec d=(3,0)\).`,p:[['a·b',18],['c·c',37],['b·c',2],['b·d',0],{k:'which pair is perpendicular?',o:['a & b','b & c','b & d'],a:'b & d'}],s:String.raw`18, 37, 2, 0. A dot product of 0 means perpendicular, so \(\vec b\perp\vec d\).`},
{l:'l6',id:'dot3d',t:'Lab09 · 3D dot product',q:String.raw`A(1,2,1), B(4,2,−2), C(1,4,1): find \(\vec{AB}\cdot\vec{AC}\) and the angle in radians. E(2,3,1), F(−1,−1,−2), J(−3,7,5): find \(\vec{EF}\cdot\vec{EJ}\) and the angle in degrees.`,p:[['AB·AC',0],['angle (rad)',1.5708,0.001],['EF·EJ',-13],['angle (degrees)',107.17565,0.01]],s:String.raw`\(\vec{AB}=(3,0,-3)\), \(\vec{AC}=(0,2,0)\): dot 0, perpendicular, \(\frac{\pi}{2}\approx1.5708\).<br>\(\vec{EF}=(-3,-4,-3)\), \(\vec{EJ}=(-5,4,4)\): dot \(=15-16-12=-13\); \(\theta=\arccos\frac{-13}{\sqrt{34}\sqrt{57}}\approx107.1757^\circ\).`},
{l:'l6',id:'cull',t:'Lab09 · Backface culling',q:String.raw`The camera is at C(1,4,3) looking at L(5,2,1). Face normals: \(\vec n_1=(2,4.5,3)\), \(\vec n_2=(1,-1.2,-2.25)\), \(\vec n_3=(0,-2,2)\). Compute each \(\vec n\cdot\vec v\) with \(\vec v=L-C\).`,p:[['n₁·v',-7],['n₂·v',10.9],['n₃·v',0],{k:'face 2 is…',o:['rendered','culled (backface)','edge-on'],a:'culled (backface)'}],s:String.raw`\(\vec v=(4,-2,-2)\). A face is visible when its normal faces the camera: \(\vec n\cdot\vec v<0\). Face 1: −7, rendered. Face 2: 10.9, backface, culled. Face 3: 0, seen edge-on.`},
{l:'l6',id:'race',t:'Lab09 · Race',q:String.raw`Car A: centre (4.5, 3.5), forward \(\vec v=(-0.71,0.71)\). Car B: centre (3.43, 0.3). Is B in front of or behind A, and on which side?`,p:[['v·AB',-1.5123,0.002],{k:'B is…',o:['in front of A','behind A'],a:'behind A'},{k:'side',o:['left of A','right of A'],a:'left of A'}],s:String.raw`\(\vec{AB}=(-1.07,-3.2)\); \(\vec v\cdot\vec{AB}\approx-1.51<0\): behind. Right-perpendicular of \(\vec v\) is (0.71, 0.71); its dot with \(\vec{AB}\) is −3.03 < 0: B is on A’s left. They are side by side when \(\vec v\cdot\vec{AB}=0\).`},
{l:'l6',id:'refl',t:'Lab09 · Reflection vector',q:String.raw`\(\hat n=(-0.44721,0.89443)\), \(\hat l=(-0.98149,-0.19151)\). Steps: \(d=\hat l\cdot\hat n\), \(\hat v=\hat l-2d\,\hat n\), \(\hat r=-\hat v\).`,p:[['d',0.26764,0.0005],['r̂ x',0.74211,0.0005],['r̂ y',0.67028,0.0005]],s:String.raw`\(d\approx0.26764\); \(\hat v\approx(-0.74211,-0.67028)\); \(\hat r\approx(0.74211,0.67028)\).`},
/* ---------- L7 ---------- */
{l:'l7',id:'crossde',t:'Ass09 · d = (2, −2, 2), e = (2, 2, 2)',q:String.raw`Compute \(\vec f=\vec d\times\vec e\), then \(\vec g=\vec e\times\vec d\), and normalise \(\vec f\).`,p:[['f x',-8],['f y',0],['f z',8],['g x',8],['g y',0],['g z',-8],['f̂ x',-0.70711,0.0005],['f̂ z',0.70711,0.0005]],s:String.raw`\(\vec f=((-2)\cdot2-2\cdot2,\;2\cdot2-2\cdot2,\;2\cdot2-(-2)\cdot2)=(-8,0,8)\). Check: \(\vec f\cdot\vec d=\vec f\cdot\vec e=0\).<br>\(\vec g=(8,0,-8)=-\vec f\) (anticommutative). \(\hat f=(-\frac{1}{\sqrt2},0,\frac{1}{\sqrt2})\).`},
{l:'l7',id:'trin',t:'Lab10 · Triangle normal',q:String.raw`A(−3,0,2), B(2,0,3), C(2,−4,3). Find \(\vec{AB}\times\vec{AC}\), the unit normal and the triangle area.`,p:[['n x',4],['n y',0],['n z',-20],['n̂ x',0.19612,0.0005],['n̂ z',-0.98058,0.0005],['area',10.19804,0.002]],s:String.raw`\(\vec{AB}=(5,0,1)\), \(\vec{AC}=(5,-4,1)\Rightarrow(4,0,-20)\). \(\hat n\approx(0.19612,0,-0.98058)\). Area \(=\frac12\sqrt{416}\approx10.19804\). Same normal at every vertex of a plane.`},
{l:'l7',id:'para',t:'Lab10 · Parallelogram',q:String.raw`\(\vec a=(4,-10,5)\), \(\vec b=(-3,-1,-3)\). Find the area of the parallelogram they span.`,p:[['area',48.88763,0.002]],s:String.raw`\(\vec a\times\vec b=(35,-3,-34)\); area \(=\sqrt{2390}\approx48.88763\).`},
{l:'l7',id:'plane',t:'Lab10 · Distance from a point to a plane',q:String.raw`P(2,2,4); the plane goes through A(−6,10,0), B(7,13,0), C(−1,15,14).`,p:[['distance',10.30204,0.002]],s:String.raw`\(\vec n=\vec{AB}\times\vec{AC}=(13,3,0)\times(5,5,14)=(42,-182,50)\). \(d=\frac{|\vec{AP}\cdot\vec n|}{\|\vec n\|}\approx10.30204\).`},
{l:'l7',id:'lr',t:'Lab10 · Relative right and left',q:String.raw`Avatar at (2,2,0), forward \(\vec f=(1,0.75,0)\), up = z-axis. Find right \(=\vec f\times\vec z\). The player clicks at (2,4,0): left or right?`,p:[['right x',0.75],['right y',-1],['right z',0],['right · mouseDir',-2],{k:'the click is on the…',o:['left','right'],a:'left'}],s:String.raw`right \(=(0.75,-1,0)\), left \(=(-0.75,1,0)\). mouseDir \(=(0,2,0)\); right·mouseDir \(=-2<0\): left side.`},
{l:'l7',id:'wall',t:'Lab10 · Moving along the wall',q:String.raw`The avatar moves with \(\vec f=(-5,-1,-1)\) into the wall W1(−4,3,0), W2(−4,3,2), W3(4,−3,0). Find the sliding direction \(\vec f-(\vec f\cdot\hat n)\hat n\).`,p:[['slide x',-2.72],['slide y',2.04],['slide z',-1]],s:String.raw`\((W_2-W_1)\times(W_3-W_1)=(0,0,2)\times(8,-6,0)=(12,16,0)\Rightarrow\hat n=(0.6,0.8,0)\). \(\vec f\cdot\hat n=-3.8\). Slide \(=(-5,-1,-1)+3.8(0.6,0.8,0)=(-2.72,2.04,-1)\).`},
{l:'l7',id:'det3',t:'3×3 determinant',q:String.raw`\(\begin{vmatrix}2&0&1\\1&3&-1\\0&4&2\end{vmatrix}\)`,p:[['det',24]],s:String.raw`\(2(3\cdot2-(-1)\cdot4)-0+1(1\cdot4-3\cdot0)=20+4=24\).`},
/* ---------- L8 ---------- */
{l:'l8',id:'nbasic',t:'Lab11 · Basics',q:String.raw`(1) Force to accelerate a 60 kg sled at 1.25 m/s². (2) An 85 kg person falls (g = 9.81): Earth’s acceleration towards them (Earth = 5.9·10²⁴ kg). (3) Weight of a 76 kg astronaut on Earth (9.8), the Moon (1.7), Mars (3.7). Type <code>1.41e-22</code> for scientific notation.`,p:[['(1) F (N)',75],['(2) a (m/s²)',1.4133e-22,0.01e-22],['(3) Earth (N)',744.8],['(3) Moon (N)',129.2],['(3) Mars (N)',281.2]],s:String.raw`(1) \(F=60\cdot1.25=75\) N. (2) \(a=\frac{85\cdot9.81}{5.9\cdot10^{24}}\approx1.41\cdot10^{-22}\) m/s². (3) 744.8 N, 129.2 N, 281.2 N. The mass stays 76 kg everywhere.`},
{l:'l8',id:'sniper',t:'Lab11 · Sniper',q:String.raw`A 42 g bullet goes from rest to 923 m/s over 0.8 m of barrel. Find the force. How fast does an 85 kg shooter in outer space recoil?`,p:[['F (N)',22363.14,30],['recoil v (m/s)',0.45607,0.005]],s:String.raw`\(a=\frac{923^2}{2\cdot0.8}\), \(F=ma\approx22363\) N. Momentum: \(0.042\cdot923=85v\Rightarrow v\approx0.45\) m/s, opposite to the bullet (Newton’s third law, reaction force).`},
{l:'l8',id:'crown',t:'Lab11 · Royal force (30° slope, frictionless, g = 9.81)',q:String.raw`Find the acceleration along the slope, the speed after 2 s and the parallel force on a 10 kg crown.`,p:[['a (m/s²)',4.905,0.01],['v after 2 s (m/s)',9.81,0.02],['F∥ (N)',49.05,0.1]],s:String.raw`\(a=g\sin30^\circ=4.905\) m/s²; \(v=at=9.81\) m/s; \(F_\parallel=ma=49.05\) N.`},
{l:'l8',id:'elev',t:'Lab11 · Elevator (g = 9.81)',q:String.raw`An elevator accelerates at 1 m/s². What “mass” does the scale show for an 85 kg person going up and going down?`,p:[['going up (kg)',93.66463,0.02],['going down (kg)',76.33537,0.02]],s:String.raw`Up: \(N=m(g+a)\Rightarrow\frac{85\cdot10.81}{9.81}\approx93.66\) kg. Down: \(\frac{85\cdot8.81}{9.81}\approx76.34\) kg.`},
{l:'l8',id:'ship',t:'Lab11 · Space ship',q:String.raw`A 15 t ship decelerates uniformly from 6000 km/h to 1000 km/h in 2 s. Find the booster thrust in kN.`,p:[['F (kN)',10416.67,2]],s:String.raw`\(\Delta v=5000\) km/h \(\approx1388.89\) m/s, \(a\approx694.44\) m/s², \(F=15000\cdot694.44\approx10416.67\) kN.`},
{l:'l8',id:'twof',t:'Two forces on a table (m = 27 kg, F₁ = 10.2 N, F₂ = 16.0 N)',q:String.raw`(a) \(\vec F_1\) along −x, \(\vec F_2\) along −y. (b) \(\vec F_2\) along +y and \(\vec F_1\) at 120° from it (30° below +x). Find the net force and acceleration in both cases.`,p:[['(a) ‖F‖ (N)',18.97472,0.01],['(a) a (m/s²)',0.70277,0.002],['(b) ‖F‖ (N)',14.02997,0.01],['(b) a (m/s²)',0.51963,0.002]],s:String.raw`(a) \(\vec F=(-10.2,-16)\): 18.97 N, \(a=0.703\) m/s² at 237.5°.<br>(b) \(\vec F_1=10.2(\cos(-30^\circ),\sin(-30^\circ))=(8.83,-5.10)\Rightarrow\vec F=(8.83,10.90)\): 14.03 N, \(a=0.520\) m/s² at 51.0°.`},
/* ---------- L9 ---------- */
{l:'l9',id:'prod',t:'Lab12 §1.2.1 · Matrix products',q:String.raw`\(P=\begin{bmatrix}1&2\\8&6\end{bmatrix}\), \(Q=\begin{bmatrix}5&6\\1&2\end{bmatrix}\), row \(r=(1\;2)\), columns \(k=\binom{1}{8}\), \(u=\binom{5}{6}\), \(z=\binom{5}{1}\), row \(w=(5\;6)\).`,p:[['(PQ)₁₁',7],['(PQ)₁₂',10],['(PQ)₂₁',46],['(PQ)₂₂',60],['r·P first entry',17],['r·P second entry',14],['P·u second entry',76],['r·z',7],{k:'is k·P defined?',o:['yes','no'],a:'no'},{k:'is k·w defined?',o:['yes','no'],a:'yes'}],s:String.raw`\(PQ=\begin{bmatrix}7&10\\46&60\end{bmatrix}\) · \(rP=(17\;14)\) · \(Pu=\binom{17}{76}\) · \(rz=(7)\), a 1×1 matrix.<br>\(kP\): 2×1 · 2×2, inner sizes differ, so not defined. \(kw\): 2×1 · 1×2 = \(\begin{bmatrix}5&6\\40&48\end{bmatrix}\).`},
{l:'l9',id:'inv2',t:'Determinant and inverse',q:String.raw`For \(P=\begin{bmatrix}1&2\\8&6\end{bmatrix}\) find \(\det P\) and \(P^{-1}\).`,p:[['det P',-10],['(P⁻¹)₁₁',-0.6],['(P⁻¹)₁₂',0.2],['(P⁻¹)₂₁',0.8],['(P⁻¹)₂₂',-0.1]],s:String.raw`\(\det P=6-16=-10\neq0\): regular. \(P^{-1}=\frac{1}{-10}\begin{bmatrix}6&-2\\-8&1\end{bmatrix}=\begin{bmatrix}-0.6&0.2\\0.8&-0.1\end{bmatrix}\).`},
{l:'l9',id:'sock',t:'Transpose and Socks ’n Boots',q:String.raw`A is 2×3 and B is 3×4. What size is \((AB)^T\), and how do you write it with \(A^T\) and \(B^T\)?`,p:[['rows',4],['columns',2],{k:'(AB)ᵀ equals',o:['AᵀBᵀ','BᵀAᵀ'],a:'BᵀAᵀ'}],s:String.raw`\(AB\) is 2×4, so \((AB)^T\) is 4×2 \(=B^TA^T\): (4×3)(3×2).`},
/* ---------- L10 ---------- */
{l:'l10',id:'arrowtrs',t:'Lab12 §1.4 · Arrow with S(2,4), R(40°), T(3,7)',q:String.raw`Build \(M=T\,R\,S\) and find the image of vertex C(1, 0).`,p:[['M₁₁',1.53209,0.0005],['M₁₂',-2.57115,0.0005],['M₂₁',1.28558,0.0005],['M₂₂',3.06418,0.0005],["C′ x",4.53209,0.0005],["C′ y",8.28558,0.0005]],s:String.raw`\(M=\begin{bmatrix}2\cos40^\circ&-4\sin40^\circ&3\\2\sin40^\circ&4\cos40^\circ&7\\0&0&1\end{bmatrix}\approx\begin{bmatrix}1.5321&-2.5712&3\\1.2856&3.0642&7\\0&0&1\end{bmatrix}\)<br>All images: (−2.6353, 7.4930) · (0.4288, 10.0642) · (4.5321, 8.2856) · (5.5712, 3.9358) · (2.5070, 1.3647) · (1.4679, 5.7144).`},
{l:'l10',id:'analysis',t:'Ass · Transformation analysis',q:String.raw`\(A=\begin{bmatrix}1.73&-1.50&5\\1.00&2.60&4\\0&0&1\end{bmatrix}\). Find \(\vec t\), \(s_x\), \(s_y\) and \(\theta\).`,p:[['t x',5],['t y',4],['s_x',2,0.01],['s_y',3,0.01],['θ (degrees)',30,0.1]],s:String.raw`\(\vec t=(5,4)\). \(s_x=\sqrt{1.73^2+1^2}\approx2\), \(s_y=\sqrt{1.5^2+2.6^2}\approx3\), \(\theta=\operatorname{atan2}(1,1.73)\approx30^\circ\).`},
{l:'l10',id:'pivorb',t:'Pivot and orbit by 30° with B(5,4)',q:String.raw`Give the translation column of the pivot matrix \(T(5,4)R(30^\circ)T(-5,-4)\) and of the orbit matrix \(R(30^\circ)T(5,4)\).`,p:[['pivot m₁₃',2.66987,0.0005],['pivot m₂₃',-1.9641,0.0005],['orbit m₁₃',2.33013,0.0005],['orbit m₂₃',5.9641,0.0005]],s:String.raw`Pivot: \(\begin{bmatrix}0.866&-0.5&2.6699\\0.5&0.866&-1.9641\\0&0&1\end{bmatrix}\). Rotation 30°, scale 1, but the last column is not B.<br>Orbit: \(\begin{bmatrix}0.866&-0.5&2.3301\\0.5&0.866&5.9641\\0&0&1\end{bmatrix}\). The last column is B rotated by 30°.`},
{l:'l10',id:'scale3',t:'3D scale about a centre',q:String.raw`Scale by factor 2 about C(1,1,1). Where does P(2,3,1) go?`,p:[['x',3],['y',5],['z',1]],s:String.raw`\(T(C)\,S\,T(-C)\): \(C+2(P-C)=(1,1,1)+2(1,2,0)=(3,5,1)\).`},
/* ---------- L11 ---------- */
{l:'l11',id:'bone',t:'Ass10 · Bone blueprint',q:String.raw`Blueprint \(B_0\) has vertices (0,0), (1,1), (5,0), (1,−1). Translate it to the shoulder M(2,5), halve its width (keep its length), incline it by 27.98°. Build E and give the image of the tip (5,0).`,p:[['E₁₁',0.88311,0.0005],['E₁₂',-0.23458,0.0005],['E₂₁',0.46916,0.0005],['E₂₂',0.44156,0.0005],['tip x',6.41556,0.001],['tip y',7.34582,0.001]],s:String.raw`\(E=T(2,5)\,R(27.98^\circ)\,S(1,0.5)\approx\begin{bmatrix}0.8831&-0.2346&2\\0.4692&0.4416&5\\0&0&1\end{bmatrix}\). Images: (2, 5) · (2.6485, 5.9107) · (6.4156, 7.3458) · (3.1177, 5.0276).`},
{l:'l11',id:'arm',t:'Two-bone arm',q:String.raw`Shoulder at (2,5). Upper arm: length 4 at 30°. Forearm: length 3, rotated a further 45° relative to the upper arm. Find the elbow and the tip.`,p:[['elbow x',5.4641,0.0005],['elbow y',7],['tip x',6.24056,0.0005],['tip y',9.89778,0.0005]],s:String.raw`\(E_u=T(2,5)R(30^\circ)\): elbow \(=E_u(4,0,1)^T=(5.46410,7)\).<br>\(E_f=E_u\,T(4,0)\,R(45^\circ)\): tip \(=E_f(3,0,1)^T=(6.24056,9.89778)\).`},
{l:'l11',id:'solar',t:'Solar system',q:String.raw`Sun at the origin; Earth at distance 10 and angle 60°; Moon at distance 2 from Earth at a relative angle of 90°. Find Earth and Moon in world space.`,p:[['Earth x',5],['Earth y',8.66025,0.0005],['Moon x',3.26795,0.0005],['Moon y',9.66025,0.0005]],s:String.raw`\(W_{moon}=R(60^\circ)T(10,0)R(90^\circ)T(2,0)\). Earth: (5, 8.6603). Moon: Earth + 2(cos 150°, sin 150°) = (3.2679, 9.6603).`},
{l:'l11',id:'lab13arm',t:'Lab13 · Robot arm (three bones)',q:String.raw`Three bones B₁, B₂, B₃ of lengths 4, 3 and 5 model a robot arm; the first bone starts at (1, 0). B₁ is constantly inclined 20° in world space, B₂ is inclined \(a=30^\circ\) in B₁ local space, B₃ is inclined \(b=45^\circ\) in B₂ local space. Each bone is the diamond blueprint \(B_0\) (length 1) scaled to its length. Build the embeddings and give the world position of the joint between B₂ and B₃, and of the tip of B₃.`,p:[['joint B₂/B₃ x',6.68713,0.0005],['joint B₂/B₃ y',3.66621,0.0005],['tip x',6.25135,0.0005],['tip y',8.64719,0.0005]],s:String.raw`Object tree: World → B₁ space → B₂ space → B₃ space. Embeddings: \(E_1=T(1,0)\,R(20^\circ)\), \(E_2=T(4,0)\,R(a)\), \(E_3=T(3,0)\,R(b)\); each bone body itself is \(S(\ell,\ldots)\,B_0\) inside its own space and does not affect the children.<br>Joint: \(E_1E_2\,(3,0,1)^T=(6.68713,\,3.66621)\). Tip: \(E_1E_2E_3\,(5,0,1)^T=(6.25135,\,8.64719)\). World angle of B₃: 20° + 30° + 45° = 95°.`},
{l:'l11',id:'lab13solar',t:'Lab13 · Solar system with a space craft',q:String.raw`Star at the origin. Planet: distance 100, orbit 350 days. Moon: distance 40 from the planet, orbit 50 days. Space craft: distance 15 from the moon, orbit 5 days. Every orbit is anti-clockwise, starts on the positive x-axis of its parent’s local space at day 0, and \(E=R\!\left(\frac{360^\circ\cdot day}{T}\right)T(d,0)\). Find the planet, the moon and the craft’s centroid at day = 37.`,p:[['planet x',78.73963,0.0005],['planet y',61.64471,0.0005],['moon x',101.37122,0.0005],['moon y',28.66272,0.0005],['craft x',101.77509,0.0005],['craft y',43.65728,0.0005]],s:String.raw`Angles at day 37: planet \(360\cdot37/350=38.05714^\circ\), moon \(360\cdot37/50=266.4^\circ\), craft \(360\cdot37/5=2664^\circ\equiv144^\circ\).<br>\(W_{planet}=R(38.05714^\circ)T(100,0)\to(78.73963,\,61.64471)\)<br>\(W_{moon}=W_{planet}\,R(266.4^\circ)T(40,0)\to(101.37122,\,28.66272)\)<br>\(W_{craft}=W_{moon}\,R(2664^\circ)T(15,0)\to(101.77509,\,43.65728)\). The world angle of each child is the sum of the angles above it.`},
/* ---------- L12 ---------- */
{l:'l12',id:'camwin',t:'A. Camera window corners',q:String.raw`Game window: 300 × 200, corners A(0,0), B(300,0), C(300,200), D(0,200). The camera sits at \(\vec c=(800,300)\), rotated \(\theta=20^\circ\), with scale \(s=0.7\). Build \(F=T(\vec c)R(\theta)S(s)\) and find the world positions of B′ and C′.`,p:[['B′ x',997.33545,0.0005],['B′ y',371.82423,0.0005],['C′ x',949.45263,0.0005],['C′ y',503.3812,0.0005]],s:String.raw`\(F=\begin{bmatrix}0.7\cos20^\circ&-0.7\sin20^\circ&800\\0.7\sin20^\circ&0.7\cos20^\circ&300\\0&0&1\end{bmatrix}\approx\begin{bmatrix}0.65778&-0.23941&800\\0.23941&0.65778&300\\0&0&1\end{bmatrix}\)<br>\(B'=F(300,0,1)^T=(997.33545,\,371.82423)\), \(C'=F(300,200,1)^T=(949.45263,\,503.38120)\). A′ is the camera itself, (800, 300).`},
{l:'l12',id:'view',t:'B. World point on the screen',q:String.raw`Same camera: \(\vec c=(800,300)\), \(\theta=20^\circ\), \(s=0.7\). The jet’s nose is at E(900, 400) in the world. Where does it appear in the game window?`,p:[['E′ x',183.10182,0.0005],['E′ y',85.38178,0.0005]],s:String.raw`\(V=S(\tfrac1{0.7})R(-20^\circ)T(-800,-300)\). Step by step: \(\vec p-\vec c=(100,100)\); rotate by −20°: \((100\cos20^\circ+100\sin20^\circ,\;-100\sin20^\circ+100\cos20^\circ)=(128.17127,\,59.76724)\); divide by 0.7: \((183.10182,\,85.38178)\).`},
{l:'l12',id:'vcol',t:'C. Third column of V (theory demo Q10)',q:String.raw`Camera without scaling (s = 1) at \(\vec c=(4,2)\), rotated \(\theta=30^\circ\). Give the third column of the view transformation \(V\).`,p:[['V₁₃',-4.4641,0.0005],['V₂₃',0.26795,0.0005]],s:String.raw`\(\hat v_1=(\cos30^\circ,\sin30^\circ)\), \(\hat v_2=(-\sin30^\circ,\cos30^\circ)\).<br>\(V_{13}=-\hat v_1\cdot\vec c=-(4\cdot0.86603+2\cdot0.5)=-4.46410\)<br>\(V_{23}=-\hat v_2\cdot\vec c=-(-4\cdot0.5+2\cdot0.86603)=0.26795\). Not (−4, −2): the translation comes before the rotation.`},
{l:'l12',id:'zoom',t:'D. Zoom in',q:String.raw`Camera at \(\vec c=(100,50)\), \(\theta=0\), scale \(s=0.5\). Where does the world point (160, 90) appear on screen, and how wide is a crate of width 12 on screen? Is this zoom in or zoom out?`,p:[['screen x',120],['screen y',80],['crate width on screen',24]],s:String.raw`\(V=S(2)T(-100,-50)\): \(((160-100)\cdot2,\;(90-50)\cdot2)=(120,80)\). Width \(12/0.5=24\). s &lt; 1, so the camera window is smaller than the game window: <b>zoom in</b>, everything twice as big.`},
{l:'l12',id:'centre',t:'E. Keep the jet in the centre',q:String.raw`No rotation, no scaling. The jet is at (900, 400) in the world. Where must the camera \(\vec c\) be so the jet appears exactly in the centre (150, 100) of the 300 × 200 game window? And with scale \(s=2\) (zoom out)?`,p:[['c₁ (s = 1)',750],['c₂ (s = 1)',300],['c₁ (s = 2)',600],['c₂ (s = 2)',200]],s:String.raw`Screen = \(\tfrac1s(\vec p-\vec c)\), so \(\vec c=\vec p-s\,(150,100)\).<br>s = 1: (900 − 150, 400 − 100) = (750, 300). s = 2: (900 − 300, 400 − 200) = (600, 200).`},
{l:'l12',id:'chain',t:'F. Object, world, screen',q:String.raw`A turret blueprint point (1, 0) is embedded with \(E=T(500,200)\,R(90^\circ)\). The camera is at (400, 100), \(\theta=0\), \(s=0.5\). Give the point in the world and on the screen.`,p:[['world x',500],['world y',201],['screen x',200],['screen y',202]],s:String.raw`World: \(E(1,0,1)^T=(500,\,201)\) (R(90°) turns (1, 0) into (0, 1)). Screen: \(V=S(2)T(-400,-100)\): \(((500-400)\cdot2,\;(201-100)\cdot2)=(200,202)\). In one go: screen = \(V\,E\,(1,0,1)^T\).`},
{l:'l12',id:'persp',t:'G. Perspective projection',q:String.raw`The projection plane is at distance \(d=2\) in front of the camera. Project the points P(4, 2, 10) and Q(4, 2, 20).`,p:[['P′ x',0.8],['P′ y',0.4],['Q′ x',0.4],['Q′ y',0.2]],s:String.raw`\(x'=\frac{d\,x}{z}\), \(y'=\frac{d\,y}{z}\). P: \((\frac{8}{10},\frac{4}{10})=(0.8,0.4)\). Q is twice as far, so it projects half as big: (0.4, 0.2).`},
/* ---------- MOCK (Practice exam 2) ---------- */
{l:'mock',id:'p1',h:'Part 1: pen &amp; paper, 80 min, no calculator, exact answers',t:'P1 · Triangle (5 pts)',q:String.raw`In a triangle \(b=4\), \(c=6\) and \(\alpha=60^\circ\) (the angle between them). Find \(a\) and the area, exactly.`,p:[['a',5.2915,0.001],['area',10.3923,0.001]],s:String.raw`\(a^2=16+36-2\cdot4\cdot6\cdot\frac12=28\Rightarrow a=2\sqrt7\). Area \(=\frac12\cdot4\cdot6\cdot\frac{\sqrt3}{2}=6\sqrt3\).`},
{l:'mock',id:'p2',t:'P2 · Sinusoidal platform (6 pts)',q:String.raw`A platform’s height oscillates between 2 and 10 with period 4 s and crosses its midline going up at t = 1. Find \(h(t)\), \(h(0)\) and the time of the first maximum.`,p:[['r',4],['c',6],['ω',1.5708,0.001],['θ',-1.5708,0.001],['h(0)',2],['first maximum t',2]],s:String.raw`\(r=4\), \(c=6\), \(\omega=\frac{\pi}{2}\), \(\theta=-\frac{\pi}{2}\): \(h(t)=4\sin(\frac{\pi}{2}t-\frac{\pi}{2})+6\). \(h(0)=2\). Maximum when \(\frac{\pi}{2}t-\frac{\pi}{2}=\frac{\pi}{2}\Rightarrow t=2\).`},
{l:'mock',id:'p3',t:'P3 · 3D triangle (7 pts)',q:String.raw`A(1,0,2), B(3,1,2), C(1,2,4). Find \(\cos\angle BAC\), the area and the unit normal at A.`,p:[['AB·AC',2],['cos ∠BAC',0.31623,0.0005],['area',3],['n̂ x',0.33333,0.0005],['n̂ y',-0.66667,0.0005],['n̂ z',0.66667,0.0005]],s:String.raw`\(\vec{AB}=(2,1,0)\), \(\vec{AC}=(0,2,2)\): dot 2, \(\cos\theta=\frac{2}{\sqrt5\sqrt8}=\frac{1}{\sqrt{10}}\). \(\vec{AB}\times\vec{AC}=(2,-4,4)\), norm 6: area 3, \(\hat n=(\frac13,-\frac23,\frac23)\).`},
{l:'mock',id:'p4',t:'P4 · TRS and inverse (6 pts)',q:String.raw`Build \(M=T(4,-1)\,R(90^\circ)\,S(2,1)\) and find the image of (1,1). Then invert \(\begin{bmatrix}2&1\\5&3\end{bmatrix}\).`,p:[['image x',3],['image y',1],['inv₁₁',3],['inv₁₂',-1],['inv₂₁',-5],['inv₂₂',2]],s:String.raw`\(M=\begin{bmatrix}0&-1&4\\2&0&-1\\0&0&1\end{bmatrix}\), \(M(1,1,1)^T=(3,1)\). det \(=6-5=1\): inverse \(\begin{bmatrix}3&-1\\-5&2\end{bmatrix}\).`},
{l:'mock',id:'g1',h:'Part 2: GeoGebra, 40 min, 5 decimals, g = 9.80665',t:'G1 · Throw from a terrace (7 pts)',q:String.raw`A ball is thrown from (0, 1.5) at 20 m/s and 30°. Find \(t_{top}\), \(y_{max}\), the time until it hits the ground and the horizontal distance.`,p:[['t_top (s)',1.01972,0.0005],['y_max (m)',6.59858,0.0005],['t ground (s)',2.17977,0.0005],['distance (m)',37.75481,0.001]],s:String.raw`\(t_{top}=\frac{10}{g}\approx1.01972\); \(y_{max}=1.5+\frac{100}{2g}\approx6.59858\); \(1.5+10t-\frac g2t^2=0\Rightarrow t\approx2.17977\); distance \(=20\cos30^\circ\cdot t\approx37.75481\).`},
{l:'mock',id:'g2',t:'G2 · Angle in 3D (3 pts)',q:String.raw`Find the angle between (1,2,3) and (−2,1,4) in degrees.`,p:[['angle (degrees)',45.58469,0.0005]],s:String.raw`Dot \(=12\); \(\theta=\arccos\frac{12}{\sqrt{14}\sqrt{21}}\approx45.58469^\circ\).`},
{l:'mock',id:'g3',t:'G3 · Robot arm (5 pts)',q:String.raw`Shoulder (2,5); upper arm length 4 at 30°; forearm length 3 at +45° relative. Build it in GeoGebra with angle sliders and give the tip.`,p:[['tip x',6.24056,0.0005],['tip y',9.89778,0.0005]],s:String.raw`(6.24056, 9.89778). The matrix construction is in lesson 11.`}
];

{
const $=id=>document.getElementById(id);
const RO=document.documentElement.lang==='ro',L=(r,e)=>RO?r:e;
const NS='http://www.w3.org/2000/svg';
const f2=(v,d=2)=>(Math.abs(v)<1e-9?0:v).toFixed(d);

/* ---------- routing ---------- */
const views=[...document.querySelectorAll('section.view')];
const links=[...document.querySelectorAll('#nav a')];
function route(){
  const id=(location.hash||'#start').slice(1);
  const v=views.find(s=>s.id===id)||views[0];
  views.forEach(s=>s.classList.toggle('on',s===v));
  links.forEach(a=>a.toggleAttribute('aria-current',a.getAttribute('href')==='#'+v.id));
  const cur=links.find(a=>a.hasAttribute('aria-current'));
  if(cur)cur.scrollIntoView({block:'nearest',inline:'nearest'});
  window.scrollTo(0,0);
}
addEventListener('hashchange',route);

/* ---------- state ---------- */
let S={obj:{},ans:{},ok:{},notes:{}};
try{const v=JSON.parse(localStorage.getItem('lina-v2')||'null');if(v)S=Object.assign(S,v);else{const o=JSON.parse(localStorage.getItem('lina-obj')||'{}');S.obj=o}}catch(e){}
const save=()=>{try{localStorage.setItem('lina-v2',JSON.stringify(S))}catch(e){}};

/* ---------- objectives ---------- */
document.querySelectorAll('ul.obj').forEach(ul=>{
  const l=ul.dataset.l;
  [...ul.children].forEach((li,i)=>{
    const k=l+'-'+i;
    li.innerHTML='<label><input type="checkbox" id="o-'+k+'"><span>'+li.innerHTML+'</span></label>';
    const cb=li.querySelector('input');cb.checked=!!S.obj[k];
    cb.addEventListener('change',()=>{S.obj[k]=cb.checked;save();prog()});
  });
});

/* ---------- expression evaluator ---------- */
function evalx(str){
  let s=String(str).trim().toLowerCase().replace(/,/g,'.').replace(/−/g,'-').replace(/[×·]/g,'*').replace(/π/g,'pi').replace(/√/g,'sqrt').replace(/\s+/g,'');
  if(!s)return NaN;
  let i=0;const D=Math.PI/180;
  const F={sqrt:Math.sqrt,sin:Math.sin,cos:Math.cos,tan:Math.tan,asin:Math.asin,acos:Math.acos,atan:Math.atan,abs:Math.abs,ln:Math.log,log:Math.log10,exp:Math.exp,
    sind:x=>Math.sin(x*D),cosd:x=>Math.cos(x*D),tand:x=>Math.tan(x*D),asind:x=>Math.asin(x)/D,acosd:x=>Math.acos(x)/D,atand:x=>Math.atan(x)/D};
  const peek=()=>s[i];
  function expr(){let v=term();while(peek()==='+'||peek()==='-'){const o=s[i++];const r=term();v=o==='+'?v+r:v-r}return v}
  function term(){let v=unary();for(;;){const c=peek();if(c==='*'||c==='/'){i++;const r=unary();v=c==='*'?v*r:v/r}else if(c&&/[0-9.a-z(]/.test(c)){v*=unary()}else break}return v}
  function unary(){if(peek()==='-'){i++;return -unary()}if(peek()==='+'){i++;return unary()}return pow()}
  function pow(){let v=atom();if(peek()==='°'){i++;v*=D}if(peek()==='^'){i++;v=Math.pow(v,unary())}return v}
  function atom(){
    const c=peek();
    if(c==='('){i++;const v=expr();if(peek()!==')')throw 0;i++;return v}
    const m=s.slice(i).match(/^(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/);
    if(m){i+=m[0].length;return parseFloat(m[0])}
    const w=s.slice(i).match(/^[a-z]+/);
    if(w){const n=w[0];i+=n.length;if(n==='pi')return Math.PI;if(n==='e')return Math.E;if(F[n]){if(peek()!=='(')return F[n](atom());i++;const v=expr();if(peek()!==')')throw 0;i++;return F[n](v)}throw 0}
    throw 0;
  }
  try{const v=expr();return i===s.length?v:NaN}catch(e){return NaN}
}

/* ---------- exercises ---------- */
const esc=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
document.querySelectorAll('.exs').forEach(box=>{
  box.innerHTML=EX.filter(e=>e.l===box.dataset.l).map(e=>{
    const id=e.l+'-'+e.id;
    const parts=e.p.map((p,j)=>{
      const pid='a-'+id+'-'+j;
      if(Array.isArray(p))return '<label for="'+pid+'">'+p[0]+'<input id="'+pid+'" inputmode="text" autocomplete="off" spellcheck="false"><small></small></label>';
      return '<label for="'+pid+'">'+p.k+'<select id="'+pid+'"><option value="">choose…</option>'+p.o.map(o=>'<option>'+o+'</option>').join('')+'</select><small></small></label>';
    }).join('');
    return (e.h?'<h3 class="exh">'+e.h+'</h3>':'')+'<div class="ex" id="ex-'+id+'"><h4>'+e.t+'</h4>'+(e.fig?'<div class="two"><p>'+e.q+'</p><svg class="tri" data-tri=\''+esc(JSON.stringify(e.fig))+'\'></svg></div>':'<p>'+e.q+'</p>')+'<div class="ans">'+parts+'</div>'+
      '<div class="row"><button class="chk" type="button">Check</button><span class="res" aria-live="polite"></span></div>'+
      '<details class="work"><summary>Working / notes</summary><div><textarea id="n-'+id+'" aria-label="Working for '+esc(e.t)+'" placeholder="Write your steps here…"></textarea></div></details>'+
      '<details><summary>Solution</summary><div>'+e.s+'</div></details></div>';
  }).join('');
});
function check(e,silent){
  const id=e.l+'-'+e.id,card=$('ex-'+id);let good=0,filled=0;
  e.p.forEach((p,j)=>{
    const inp=$('a-'+id+'-'+j),msg=inp.nextElementSibling,raw=inp.value;
    S.ans[id+'-'+j]=raw;inp.classList.remove('good','bad');msg.textContent='';
    if(raw==='')return;filled++;
    let ok;
    if(Array.isArray(p)){const v=evalx(raw);if(isNaN(v)){msg.textContent='can’t read that';inp.classList.add('bad');return}
      const tol=p[2]!==undefined?p[2]:Math.max(0.01,Math.abs(p[1])*0.002);ok=Math.abs(v-p[1])<=tol;if(!ok)msg.textContent='= '+(+v.toPrecision(7));}
    else ok=raw===p.a;
    inp.classList.add(ok?'good':'bad');if(ok)good++;
  });
  const res=card.querySelector('.res'),all=good===e.p.length;
  S.ok[id]=all;card.classList.toggle('solved',all);
  res.className='res'+(all?' all':'');res.textContent=filled?(all?'All correct ✓':good+' / '+e.p.length+' correct'):'';
  if(!silent){save();prog()}
}
EX.forEach(e=>{
  const id=e.l+'-'+e.id,card=$('ex-'+id);if(!card)return;
  e.p.forEach((p,j)=>{const inp=$('a-'+id+'-'+j);const v=S.ans[id+'-'+j];if(v!==undefined)inp.value=v;
    inp.addEventListener('keydown',ev=>{if(ev.key==='Enter')check(e)});});
  card.querySelector('.chk').addEventListener('click',()=>check(e));
  const ta=$('n-'+id);ta.value=S.notes[id]||'';if(ta.value)ta.closest('details').open=true;
  ta.addEventListener('input',()=>{S.notes[id]=ta.value;save()});
  if(e.p.some((p,j)=>S.ans[id+'-'+j]))check(e,true);
});


/* ---------- triangle drawings ---------- */
function drawTri(svg,sp){svg.classList.add('trifig');
  const W=360,H=240,pad=42;svg.setAttribute('viewBox','-24 -4 '+(W+48)+' '+(H+24));svg.innerHTML='';
  const P=sp.P,V=['A','B','C'],xs=V.map(v=>P[v][0]),ys=V.map(v=>P[v][1]);
  const mnx=Math.min(...xs),mny=Math.min(...ys),dx=Math.max(...xs)-mnx||1,dy=Math.max(...ys)-mny||1;
  const k=Math.min((W-2*pad)/dx,(H-2*pad)/dy),ox=(W-dx*k)/2,oy=(H-dy*k)/2;
  const m=p=>[ox+(p[0]-mnx)*k,H-(oy+(p[1]-mny)*k)];
  const Q={};V.forEach(v=>Q[v]=m(P[v]));
  const u=sp.u||[],kn=sp.k||[];
  const col=id=>u.includes(id)?'var(--red)':kn.includes(id)?'var(--blue)':(sp.pair&&(id===sp.pair||id===sp.pair.toLowerCase()))?'var(--blue)':'currentColor';
  const G=[(Q.A[0]+Q.B[0]+Q.C[0])/3,(Q.A[1]+Q.B[1]+Q.C[1])/3];
  const g=el('g',{},svg);
  const nrm=(x,y)=>{const l=Math.hypot(x,y)||1;return[x/l,y/l]};
  if(sp.arc){const r=Math.hypot(Q.B[0]-Q.A[0],Q.B[1]-Q.A[1]);el('path',{d:'M'+Q.B+' A'+r+','+r+' 0 0,0 '+Q.C,fill:'none',stroke:'var(--mute)','stroke-dasharray':'5 5','stroke-width':2},g);}
  el('polygon',{points:V.map(v=>Q[v].join(',')).join(' '),fill:'var(--soft)',stroke:'currentColor','stroke-width':2.5,'stroke-linejoin':'round'},g);
  const opp={a:['B','C'],b:['C','A'],c:['A','B']};
  function foot(v){const[o1,o2]=v==='A'?['B','C']:v==='B'?['C','A']:['A','B'];const p=Q[v],a=Q[o1],b=Q[o2];const d=[b[0]-a[0],b[1]-a[1]];const t=((p[0]-a[0])*d[0]+(p[1]-a[1])*d[1])/(d[0]**2+d[1]**2);return{F:[a[0]+t*d[0],a[1]+t*d[1]],d}}
  function rmark(F,d,p,c){const e1=nrm(...d),e2=nrm(p[0]-F[0],p[1]-F[1]),s=10;el('path',{d:'M'+(F[0]+e1[0]*s)+','+(F[1]+e1[1]*s)+' l'+e2[0]*s+','+e2[1]*s+' l'+(-e1[0]*s)+','+(-e1[1]*s),fill:'none',stroke:c,'stroke-width':1.5},g)}
  if(sp.h){const{F,d}=foot(sp.h);const p=Q[sp.h];el('line',{x1:p[0],y1:p[1],x2:F[0],y2:F[1],stroke:'var(--red)','stroke-width':2,'stroke-dasharray':'6 4'},g);rmark(F,d,p,'var(--red)');
    const mid=[(p[0]+F[0])/2,(p[1]+F[1])/2],n=nrm(-(F[1]-p[1]),F[0]-p[0]);txt(g,mid[0]+n[0]*10-4,mid[1]+n[1]*10+5,'h',{fill:'var(--red)','font-weight':700,'font-size':16});
    const fo=nrm(F[0]-G[0],F[1]-G[1]);txt(g,F[0]+fo[0]*14-5,F[1]+fo[1]*14+5,'F',{fill:'var(--red)','font-size':14});}
  if(sp.lines){const A=Q.A,B=Q.B,C=Q.C,M=[(A[0]+B[0])/2,(A[1]+B[1])/2];const{F,d}=foot('C');
    const la=Math.hypot(C[0]-A[0],C[1]-A[1]),lb=Math.hypot(C[0]-B[0],C[1]-B[1]);const D=[A[0]+(B[0]-A[0])*la/(la+lb),A[1]+(B[1]-A[1])*la/(la+lb)];
    const pn=nrm(-d[1],d[0]);el('line',{x1:M[0]+pn[0]*30,y1:M[1]+pn[1]*30,x2:M[0]-pn[0]*170,y2:M[1]-pn[1]*170,stroke:'var(--mute)','stroke-width':1.5,'stroke-dasharray':'3 4'},g);
    el('line',{x1:C[0],y1:C[1],x2:M[0],y2:M[1],stroke:'var(--green)','stroke-width':2.5},g);
    el('line',{x1:C[0],y1:C[1],x2:F[0],y2:F[1],stroke:'var(--red)','stroke-width':2.5,'stroke-dasharray':'6 4'},g);rmark(F,d,C,'var(--red)');
    el('line',{x1:C[0],y1:C[1],x2:D[0],y2:D[1],stroke:'var(--blue)','stroke-width':2.5},g);
    [[M,'M','var(--green)'],[F,'F','var(--red)'],[D,'',''] ].forEach(([p,t,c])=>{if(t)txt(g,p[0]-5,p[1]+20,t,{fill:c,'font-weight':700})});}
  // angles
  V.forEach(v=>{const lab=sp.g&&sp.g[v];const isR=sp.r===v;if(!lab&&!isR)return;
    const others=V.filter(o=>o!==v),p=Q[v],e1=nrm(Q[others[0]][0]-p[0],Q[others[0]][1]-p[1]),e2=nrm(Q[others[1]][0]-p[0],Q[others[1]][1]-p[1]);
    const c=col(v);
    if(isR){const s=12;el('path',{d:'M'+(p[0]+e1[0]*s)+','+(p[1]+e1[1]*s)+' l'+e2[0]*s+','+e2[1]*s+' l'+(-e1[0]*s)+','+(-e1[1]*s),fill:'none',stroke:'currentColor','stroke-width':1.5},g)}
    else{const r=24,a1=[p[0]+e1[0]*r,p[1]+e1[1]*r],a2=[p[0]+e2[0]*r,p[1]+e2[1]*r],cr=e1[0]*e2[1]-e1[1]*e2[0];el('path',{d:'M'+a1+' A'+r+','+r+' 0 0,'+(cr>0?1:0)+' '+a2,fill:'none',stroke:c,'stroke-width':2.5},g)}
    if(lab){const gr={A:'α',B:'β',C:'γ'}[v];let L2=String(lab).trim();if(/^[αβγ] (?!=)/.test(L2))L2=L2.replace(/^([αβγ]) /,'$1 = ');if(!/[αβγ]/.test(L2))L2=(/\?$/.test(L2)?gr+' = ?':gr+' = '+L2);const b=nrm(e1[0]+e2[0],e1[1]+e2[1]),ang=Math.acos(Math.max(-1,Math.min(1,e1[0]*e2[0]+e1[1]*e2[1])))*180/Math.PI,dd=44+Math.max(0,55-ang)*1.1+L2.length*1.5;const t=txt(g,p[0]+b[0]*dd,p[1]+b[1]*dd+5,L2,{fill:c,'font-weight':700,'font-size':15,'text-anchor':'middle'});}
  });
  // sides
  if(sp.s)Object.keys(sp.s).forEach(sd=>{const[p1,p2]=opp[sd],a=Q[p1],b=Q[p2],mid=[(a[0]+b[0])/2,(a[1]+b[1])/2],o=nrm(mid[0]-G[0],mid[1]-G[1]);
    let sl=String(sp.s[sd]).trim();if(!sl.startsWith(sd)){const rest=sl.replace(/\s*\?$/,'');sl=sl==='?'?sd+' = ?':/\?$/.test(sl)?(/^[a-zA-Z ]+$/.test(rest)?sd+' ('+rest+') = ?':sd+' = '+rest+' = ?'):sd+' = '+sl}const off=14+Math.abs(o[0])*sl.length*4+Math.abs(o[1])*6;txt(g,mid[0]+o[0]*off,mid[1]+o[1]*off+5,sl,{fill:col(sd),'font-weight':700,'font-size':15,'text-anchor':'middle'})});
  // vertex names
  V.forEach(v=>{const nm=sp.n&&sp.n[v]?v+' ('+sp.n[v]+')':v;const p=Q[v],o=nrm(p[0]-G[0],p[1]-G[1]);txt(g,p[0]+o[0]*16,p[1]+o[1]*16+5,nm,{'font-weight':700,'text-anchor':'middle','font-size':15})});
  (sp.t||[]).forEach(([x,y,t,c])=>{const p=m([x,y]);txt(g,p[0],p[1],t,{fill:'var(--'+c+')','font-weight':700,'font-size':14})});
  if(sp.g||sp.s)txt(svg,W+20,H+16,L('α în A · β în B · γ în C · latura a e opusă lui A','α at A · β at B · γ at C · side a is opposite A'),{fill:'var(--mute)','font-size':11,'text-anchor':'end'});
}
document.querySelectorAll('svg.tri').forEach(sv=>{try{drawTri(sv,JSON.parse(sv.dataset.tri))}catch(e){}});

/* ---------- SSA figure ---------- */
{const sv=$('ssafig');if(sv){const k=32,ox=24,oy=205,m=p=>[ox+p[0]*k,oy-p[1]*k];const A=m([0,0]),C=m([6.128,5.142]),B1=m([9.22,0]),B2=m([3.036,0]);const g=el('g',{},sv);
  el('line',{x1:A[0],y1:A[1],x2:345,y2:A[1],stroke:'var(--mute)','stroke-width':1.5},g);
  el('circle',{cx:C[0],cy:C[1],r:6*k,fill:'none',stroke:'var(--mute)','stroke-dasharray':'4 5'},g);
  el('polygon',{points:[A,C,B1].map(p=>p.join(',')).join(' '),fill:'var(--soft)',stroke:'currentColor','stroke-width':2.5},g);
  el('line',{x1:C[0],y1:C[1],x2:B2[0],y2:B2[1],stroke:'var(--red)','stroke-width':2.5,'stroke-dasharray':'7 4'},g);
  el('path',{d:'M'+(A[0]+26)+','+A[1]+' A26,26 0 0,0 '+(A[0]+26*Math.cos(0.698))+','+(A[1]-26*Math.sin(0.698)),fill:'none',stroke:'var(--blue)','stroke-width':2.5},g);
  txt(g,A[0]+32,A[1]-8,'40°',{fill:'var(--blue)','font-weight':700});txt(g,A[0]-4,A[1]+20,'A',{'font-weight':700});txt(g,C[0]-4,C[1]-10,'C',{'font-weight':700});
  txt(g,B1[0]-6,B1[1]+20,'B₁',{'font-weight':700});txt(g,B2[0]-6,B2[1]+20,'B₂',{fill:'var(--red)','font-weight':700});
  txt(g,(A[0]+C[0])/2-34,(A[1]+C[1])/2,'b = 8',{fill:'var(--blue)','font-weight':700});txt(g,(C[0]+B1[0])/2+8,(C[1]+B1[1])/2,'a = 6',{fill:'var(--blue)','font-weight':700});txt(g,(C[0]+B2[0])/2-38,(C[1]+B2[1])/2+20,'a = 6',{fill:'var(--red)','font-weight':700});}}

/* ---------- triangle lab ---------- */
{const sv=$('tlab');if(sv){
  const u=46,ox=20,oy=385,T={A:[1.5,1],B:[11,1.5],C:[5,6.5]};let drag=null;
  const m=p=>[ox+p[0]*u,oy-p[1]*u],inv=(x,y)=>[(x-ox)/u,(oy-y)/u];
  const L=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]);
  const ang=(p,q,r)=>{const a=[q[0]-p[0],q[1]-p[1]],b=[r[0]-p[0],r[1]-p[1]];return Math.acos(Math.max(-1,Math.min(1,(a[0]*b[0]+a[1]*b[1])/Math.hypot(...a)/Math.hypot(...b))))};
  function draw(){
    sv.innerHTML='';const g=el('g',{},sv);grid(g,640,400,ox,oy,u);
    const A=T.A,B=T.B,C=T.C,a=L(B,C),b=L(C,A),c=L(A,B),al=ang(A,B,C),be=ang(B,C,A),ga=Math.PI-al-be;
    const D=2*(A[0]*(B[1]-C[1])+B[0]*(C[1]-A[1])+C[0]*(A[1]-B[1]));
    const s2=p=>p[0]**2+p[1]**2,U=[(s2(A)*(B[1]-C[1])+s2(B)*(C[1]-A[1])+s2(C)*(A[1]-B[1]))/D,(s2(A)*(C[0]-B[0])+s2(B)*(A[0]-C[0])+s2(C)*(B[0]-A[0]))/D],R=L(U,A);
    if($('tlcirc').checked){const c0=m(U);el('circle',{cx:c0[0],cy:c0[1],r:R*u,fill:'none',stroke:'var(--blue)','stroke-dasharray':'6 6','stroke-width':1.5},g);el('circle',{cx:c0[0],cy:c0[1],r:3,fill:'var(--blue)'},g);}
    const sp={P:{A,B,C},s:{a:'a = '+f2(a),b:'b = '+f2(b),c:'c = '+f2(c)},g:{A:'α = '+f2(al*180/Math.PI,1)+'°',B:'β = '+f2(be*180/Math.PI,1)+'°',C:'γ = '+f2(ga*180/Math.PI,1)+'°'}};
    const P=[A,B,C].map(m),G=[(P[0][0]+P[1][0]+P[2][0])/3,(P[0][1]+P[1][1]+P[2][1])/3];
    el('polygon',{points:P.map(p=>p.join(',')).join(' '),fill:'var(--soft)','fill-opacity':0.7,stroke:'currentColor','stroke-width':3},g);
    if($('tlalt').checked){const d=[P[1][0]-P[0][0],P[1][1]-P[0][1]],t=((P[2][0]-P[0][0])*d[0]+(P[2][1]-P[0][1])*d[1])/(d[0]**2+d[1]**2),F=[P[0][0]+t*d[0],P[0][1]+t*d[1]];
      el('line',{x1:P[2][0],y1:P[2][1],x2:F[0],y2:F[1],stroke:'var(--red)','stroke-width':2,'stroke-dasharray':'6 4'},g);txt(g,F[0]+6,F[1]-6,'F',{fill:'var(--red)'});}
    const nm=['A','B','C'],col=['var(--blue)','var(--red)','var(--green)'];
    [[1,2,'a'],[2,0,'b'],[0,1,'c']].forEach(([i,j,s],k)=>{const mid=[(P[i][0]+P[j][0])/2,(P[i][1]+P[j][1])/2],o=[mid[0]-G[0],mid[1]-G[1]],l=Math.hypot(...o)||1;txt(g,mid[0]+o[0]/l*22,mid[1]+o[1]/l*22+5,sp.s[s],{'text-anchor':'middle','font-weight':700,fill:col[k]})});
    P.forEach((p,i)=>{const o=[p[0]-G[0],p[1]-G[1]],l=Math.hypot(...o)||1;const v=nm[i];
      txt(g,p[0]-o[0]/l*52,p[1]-o[1]/l*52+5,sp.g[v],{'text-anchor':'middle','font-size':13,fill:col[i],'font-weight':700});
      el('circle',{cx:p[0],cy:p[1],r:11,fill:col[i],stroke:'var(--card)','stroke-width':3,style:'cursor:grab'},g);txt(g,p[0]+o[0]/l*24,p[1]+o[1]/l*24+6,v,{'text-anchor':'middle','font-weight':700,'font-size':17});});
    const r1=a/Math.sin(al),r2=b/Math.sin(be),r3=c/Math.sin(ga);
    const t1=a*a+b*b,t2=-2*a*b*Math.cos(ga),c2=c*c,mx=Math.max(t1,Math.abs(t2),c2,1);
    const bar=(lab,v,cl)=>'<div style="display:grid;grid-template-columns:150px minmax(0,1fr) 70px;gap:8px;align-items:center;margin:3px 0"><span>'+lab+'</span><i style="display:block;height:14px;border-radius:7px;background:'+cl+';width:'+(100*Math.abs(v)/mx)+'%"></i><b>'+(v>=0?'':'−')+f2(Math.abs(v),1)+'</b></div>';
    const gd=ga*180/Math.PI;
    $('tlinfo').innerHTML='<p style="margin:8px 0 4px"><strong>Law of Sines:</strong> a/sin α = '+f2(r1)+' · b/sin β = '+f2(r2)+' · c/sin γ = '+f2(r3)+L(' · diametrul cercului 2R = ',' · circle diameter 2R = ')+f2(2*R)+'</p>'+
     '<p style="margin:8px 0 4px"><strong>Law of Cosines '+L('pentru','for')+' c:</strong> c² = a² + b² − 2ab·cos γ</p>'+bar('a² + b²',t1,'var(--blue)')+bar('− 2ab·cos γ',t2,t2<0?'var(--red)':'var(--green)')+bar('c²',c2,'currentColor')+
     '<p style="margin:4px 0 0">'+(Math.abs(gd-90)<1.5?L('γ ≈ 90°: corecția e ≈ 0, ai Pitagora.','γ ≈ 90°: the correction is ≈ 0, you have Pythagoras.'):gd<90?L('γ &lt; 90°: corecția e negativă, deci c e mai scurtă decât la Pitagora.','γ &lt; 90°: the correction is negative, so c is shorter than with Pythagoras.'):L('γ &gt; 90°: corecția e pozitivă, deci c e mai lungă decât la Pitagora.','γ &gt; 90°: the correction is positive, so c is longer than with Pythagoras.'))+L(' Aria',' Area')+' = ½·a·b·sin γ = '+f2(0.5*a*b*Math.sin(ga))+'</p>';
  }
  const pt=ev=>{const p=sv.createSVGPoint();p.x=ev.clientX;p.y=ev.clientY;const q=p.matrixTransform(sv.getScreenCTM().inverse());return[q.x,q.y]};
  sv.addEventListener('pointerdown',ev=>{const[x,y]=pt(ev);let best=null,bd=34;for(const v in T){const p=m(T[v]);const d=Math.hypot(p[0]-x,p[1]-y);if(d<bd){bd=d;best=v}}if(best){drag=best;sv.setPointerCapture(ev.pointerId);ev.preventDefault()}});
  sv.addEventListener('pointermove',ev=>{if(!drag)return;const[x,y]=pt(ev);let q=inv(x,y);q=[Math.max(0.3,Math.min(13.4,q[0])),Math.max(0.3,Math.min(8,q[1]))];const old=T[drag];T[drag]=q;
    const A=T.A,B=T.B,C=T.C;if(Math.abs((B[0]-A[0])*(C[1]-A[1])-(C[0]-A[0])*(B[1]-A[1]))<1.5||Math.min(L(A,B),L(B,C),L(C,A))<1)T[drag]=old;draw()});
  ['pointerup','pointercancel'].forEach(t=>sv.addEventListener(t,()=>drag=null));
  ['tlcirc','tlalt'].forEach(i=>$(i).addEventListener('change',draw));draw();
}}

/* ---------- progress ---------- */
const names=RO?{l0:'0 · Aritmetică',l1:'1 · Triunghiuri',l2:'2 · Cercul unitate',l3:'3 · Funcții',l4:'4 · Vectori',l5:'5 · Cinematică',l6:'6 · Dot product',l7:'7 · Cross product',l8:'8 · Dinamică',l9:'9 · Matrici',l10:'10 · Transformări',l11:'11 · Scene graphs',l12:'12 · View transformation',mock:'Mock exams'}:{l0:'0 · Arithmetic',l1:'1 · Triangles',l2:'2 · Unit circle',l3:'3 · Functions',l4:'4 · Vectors',l5:'5 · Kinematics',l6:'6 · Dot product',l7:'7 · Cross product',l8:'8 · Dynamics',l9:'9 · Matrices',l10:'10 · Transformations',l11:'11 · Scene graphs',l12:'12 · View transformation',mock:'Mock exams'};
function prog(){
  let tot=0,ok=0;
  const sh=window.__studio?window.__studio.TK.filter(t=>(S.st&&S.st[t.id]&&S.st[t.id].lv>=t.lv)).length:0,nt=window.__studio?window.__studio.TK.length:9;
  $('prog').innerHTML='<a href="#studio"><b>Studio ▶ Tank Outpost</b><br><small>'+sh+'/'+nt+' tickets shipped</small><i><s style="width:'+(100*sh/nt)+'%"></s></i></a>'+Object.keys(names).map(l=>{
    const ul=document.querySelector('ul.obj[data-l="'+l+'"]');const n=ul?ul.children.length:0;
    let c=0;for(let i=0;i<n;i++)if(S.obj[l+'-'+i])c++;
    const ex=EX.filter(e=>e.l===l),xs=ex.filter(e=>S.ok[e.l+'-'+e.id]).length;
    tot+=n+ex.length;ok+=c+xs;
    return '<a href="#'+l+'"><b>'+names[l]+'</b><br><small>'+c+'/'+n+L(' obiective · ',' objectives · ')+xs+'/'+ex.length+L(' exerciții',' exercises')+'</small><i><s style="width:'+(100*(c+xs)/Math.max(n+ex.length,1))+'%"></s></i></a>';
  }).join('');
  $('pct').textContent=Math.round(100*ok/Math.max(tot,1))+'%';
}
prog();

/* ---------- export / import ---------- */
$('expbtn').addEventListener('click',()=>{
  const t=btoa(unescape(encodeURIComponent(JSON.stringify(S))));$('exptxt').value=t;$('exptxt').select();
  const done=m=>$('expmsg').textContent=m;
  try{navigator.clipboard.writeText(t).then(()=>done(L('Copiat ✓','Copied ✓')),()=>done(L('Selectat: apasă Ctrl+C','Selected: press Ctrl+C')))}catch(e){done(L('Selectat: apasă Ctrl+C','Selected: press Ctrl+C'))}
});
$('impbtn').addEventListener('click',()=>{
  try{const v=JSON.parse(decodeURIComponent(escape(atob($('exptxt').value.trim()))));if(!v||!v.obj)throw 0;
    S=Object.assign({obj:{},ans:{},ok:{},notes:{}},v);save();$('expmsg').textContent=L('Încărcat ✓ Se reîncarcă…','Loaded ✓ Reloading…');setTimeout(()=>location.reload(),600)}
  catch(e){$('expmsg').textContent=L('Textul nu e valid','That text is not valid')}
});

/* ---------- countdown ---------- */
{const now=new Date();const t0=new Date(now.getFullYear(),now.getMonth(),now.getDate());const ex=new Date(2027,0,15);
 $('days').textContent=Math.max(0,Math.round((ex-t0)/864e5));}

/* ---------- plan ---------- */
const plan=RO?[
['13 dec','GeoGebra instalat, 5 zecimale · Lecțiile 0 + 1 · Studio cap. 1','l1'],['14 dec','Lecția 2 · Cercul unitate (tabelul pe de rost!) · Studio cap. 2','l2'],['15 dec','Lecția 3 · Funcții sinus','l3'],['16 dec','Lecția 4 · Vectori','l4'],['17 dec','Lecția 5 · Cinematică','l5'],['18 dec','Lecția 6 · Dot product','l6'],['19 dec','Mock oficial Lab08, cronometrat 80 + 40 min','mock'],['20 dec','Lecția 7 · Cross product + determinanți','l7'],['21 dec','Lecția 8 · Dinamică','l8'],['22 dec','Lecția 9 · Matrici','l9'],['23 dec','Lecția 10 · Transformări TRS','l10'],['24–26 dec','Crăciun: liber sau doar formulele, 20 de minute pe zi','formule'],['27 dec','Lecția 11 · Scene graphs','l11'],['28 dec','Lecția 12 · View transformation + Simulare examen: teorie','l12'],['29 dec','Practice exam 2 + Simulare examen: lab demo','exam'],['30 dec','Refaci tot ce ai greșit · formulele pe de rost','formule'],['ianuarie','Recapitulare 1–6, apoi 7–12, exerciții de viteză în GeoGebra, Studio pentru ce nu stă','studio'],['14 ian','Mock oficial încă o dată + formule','formule'],['15 ian','Examen LINA','',2]]:[
['13 Dec','GeoGebra installed, 5 decimals · Lessons 0 + 1 · Studio ch. 1','l1'],['14 Dec','Lesson 2 · Unit circle (learn the table!) · Studio ch. 2','l2'],['15 Dec','Lesson 3 · Sine functions','l3'],['16 Dec','Lesson 4 · Vectors','l4'],['17 Dec','Lesson 5 · Kinematics','l5'],['18 Dec','Lesson 6 · Dot product','l6'],['19 Dec','Official mock Lab08, timed 80 + 40 min','mock'],['20 Dec','Lesson 7 · Cross product + determinants','l7'],['21 Dec','Lesson 8 · Dynamics','l8'],['22 Dec','Lesson 9 · Matrices','l9'],['23 Dec','Lesson 10 · TRS transformations','l10'],['24–26 Dec','Christmas: free, or just the formulas, 20 minutes a day','formule'],['27 Dec','Lesson 11 · Scene graphs','l11'],['28 Dec','Lesson 12 · View transformation + Exam simulator: theory','l12'],['29 Dec','Practice exam 2 + Exam simulator: lab demo','exam'],['30 Dec','Redo everything you got wrong · formulas by heart','formule'],['January','Review 1–6, then 7–12, GeoGebra speed drills, Studio for whatever doesn’t stick','studio'],['14 Jan','The official mock once more + formulas','formule'],['15 Jan','LINA exam','',2]];
$('plangrid').innerHTML=plan.map(p=>'<div class="'+(p[3]===2?'lina':'')+'"><b>'+p[0]+'</b><span>'+(p[2]?'<a href="#'+p[2]+'" style="color:inherit">'+p[1]+'</a>':p[1])+'</span></div>').join('');

/* ---------- svg helpers ---------- */
function el(t,a,p){if(a&&a['stroke-width']!=null&&!a.keepw)a['stroke-width']=Math.max(1,+a['stroke-width']*0.55);const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
function txt(p,x,y,s,a={}){const e=el('text',Object.assign({x,y,'font-size':14,fill:'currentColor'},a),p);e.textContent=s;return e}
function arrow(p,x1,y1,x2,y2,col,w=2.5){
  el('line',{x1,y1,x2,y2,stroke:col,'stroke-width':w},p);
  const a=Math.atan2(y2-y1,x2-x1),h=10;
  el('polygon',{points:[x2,y2,x2-h*Math.cos(a-0.4),y2-h*Math.sin(a-0.4),x2-h*Math.cos(a+0.4),y2-h*Math.sin(a+0.4)].join(','),fill:col},p);
}
function grid(g,W,H,ox,oy,u){
  for(let x=ox%u;x<W;x+=u)el('line',{x1:x,y1:0,x2:x,y2:H,stroke:'var(--grid)'},g);
  for(let y=oy%u;y<H;y+=u)el('line',{x1:0,y1:y,x2:W,y2:y,stroke:'var(--grid)'},g);
  el('line',{x1:0,y1:oy,x2:W,y2:oy,stroke:'var(--mute)'},g);el('line',{x1:ox,y1:0,x2:ox,y2:H,stroke:'var(--mute)'},g);
}

/* ---------- unit circle ---------- */
function uc(svg,deg){
  svg.innerHTML='';const cx=165,cy=165,R=125,a=deg*Math.PI/180,c=Math.cos(a),s=Math.sin(a);
  const g=el('g',{},svg);
  [[0,'Q1'],[1,'Q2'],[2,'Q3'],[3,'Q4']].forEach(([i,q])=>{const m=(i*90+45)*Math.PI/180;txt(g,cx+Math.cos(m)*R*0.62-10,cy-Math.sin(m)*R*0.62+5,q,{fill:'var(--mute)','font-size':13})});
  el('line',{x1:cx-R-20,y1:cy,x2:cx+R+20,y2:cy,stroke:'var(--mute)'},g);el('line',{x1:cx,y1:cy-R-20,x2:cx,y2:cy+R+20,stroke:'var(--mute)'},g);
  el('circle',{cx,cy,r:R,fill:'none',stroke:'currentColor','stroke-width':1.5},g);
  const px=cx+R*c,py=cy-R*s;
  const n=((deg%360)+360)%360,large=Math.abs(deg)>180?1:0,sweep=deg>=0?0:1,r=30;
  if(Math.abs(deg)>0.5)el('path',{d:'M'+(cx+r)+','+cy+' A'+r+','+r+' 0 '+large+','+sweep+' '+(cx+r*c)+','+(cy-r*s),fill:'none',stroke:'var(--red)','stroke-width':2},g);
  el('line',{x1:cx,y1:cy,x2:px,y2:py,stroke:'currentColor','stroke-width':2},g);
  el('line',{x1:cx,y1:cy,x2:px,y2:cy,stroke:'var(--blue)','stroke-width':5},g);
  el('line',{x1:px,y1:cy,x2:px,y2:py,stroke:'var(--red)','stroke-width':5},g);
  el('circle',{cx:px,cy:py,r:6,fill:'currentColor'},g);
  txt(g,(cx+px)/2-14,cy+(s>=0?20:-8),'cos',{fill:'var(--blue)','font-weight':700});
  txt(g,px+(c>=0?8:-32),(cy+py)/2+5,'sin',{fill:'var(--red)','font-weight':700});
  txt(g,Math.min(Math.max(px+(c>=0?10:-100),4),210),Math.min(Math.max(py+(s>=0?-12:24),16),322),'('+f2(c)+', '+f2(s)+')',{'font-size':14,'font-weight':600});
  txt(g,cx+R+8,cy-6,'1',{fill:'var(--mute)'});
  const side=el('g',{},svg);txt(side,318,40,'α = '+deg+'°',{'font-size':17,'font-weight':700});
  txt(side,318,64,'= '+f2(a,4)+' rad',{fill:'var(--mute)'});
  txt(side,318,100,L('punctul =','point ='),{fill:'var(--mute)'});txt(side,318,120,'(cos α, sin α)',{'font-weight':700});
  return {a,c,s,n};
}
function heroUC(){const d=+$('ucang').value;const r=uc($('ucsvg'),d);$('ucdeg').textContent=d+'°';$('ucrad').textContent=f2(r.a,4);$('uccos').textContent=f2(r.c,4);$('ucsin').textContent=f2(r.s,4);$('uctan').textContent=Math.abs(r.c)<1e-9?L('nedefinit','undefined'):f2(r.s/r.c,4)}
$('ucang').addEventListener('input',heroUC);heroUC();
function l2UC(){const d=+$('uc2a').value;const r=uc($('uc2'),d);$('uc2d').textContent=d+'°';
  const q=r.n===0||r.n===90||r.n===180||r.n===270?L('pe o axă','on an axis'):r.n<90?'Q1: sin +, cos +, tan +':r.n<180?'Q2: sin +, cos −, tan −':r.n<270?'Q3: sin −, cos −, tan +':'Q4: sin −, cos +, tan −';
  const ref=r.n<=90?r.n:r.n<=180?180-r.n:r.n<=270?r.n-180:360-r.n;
  $('uc2q').textContent=q+L(' · unghi de referință ',' · reference angle ')+ref+'° · tan = '+(Math.abs(r.c)<1e-9?L('nedefinit','undefined'):f2(r.s/r.c,4));}
$('uc2a').addEventListener('input',l2UC);l2UC();

/* ---------- sine ---------- */
function sine(){
  const r=+$('sr').value,w=+$('sw').value,t=+$('st').value,c=+$('sc').value;
  $('srv').textContent=r;$('swv').textContent=w;$('stv').textContent=f2(t,3);$('scv').textContent=c;
  const svg=$('sinsvg');svg.innerHTML='';const W=640,H=300,X0=-1,X1=4*Math.PI,ux=W/(X1-X0),uy=H/16,ox=-X0*ux,oy=H/2;
  const g=el('g',{},svg);grid(g,W,H,ox,oy,uy);
  for(let k=1;k<=8;k++){const x=ox+k*Math.PI/2*ux;txt(g,x-10,oy+16,k%2?k+'π/2':(k/2===1?'π':k/2+'π'),{'font-size':12,fill:'var(--mute)'})}
  [[c,'c'],[c+r,'max'],[c-r,'min']].forEach(([v,l],i)=>{const y=oy-v*uy;el('line',{x1:0,y1:y,x2:W,y2:y,stroke:i?'var(--mute)':'var(--blue)','stroke-dasharray':'6 5'},g);txt(g,W-38,y-4,l,{fill:i?'var(--mute)':'var(--blue)','font-size':13})});
  let d='';for(let i=0;i<=400;i++){const x=X0+(X1-X0)*i/400;const y=r*Math.sin(w*x+t)+c;d+=(i?'L':'M')+(ox+x*ux).toFixed(1)+','+(oy-y*uy).toFixed(1)}
  el('path',{d,fill:'none',stroke:'var(--red)','stroke-width':3},g);
  const T=2*Math.PI/w;let x0=-t/w;while(x0<0)x0+=T;while(x0>T)x0-=T;
  el('circle',{cx:ox+x0*ux,cy:oy-c*uy,r:6,fill:'var(--blue)'},g);txt(g,ox+x0*ux+8,oy-c*uy-8,'x₀',{fill:'var(--blue)','font-weight':700});
  const q=-c/r;const roots=Math.abs(q)<=1?L('rădăcini: sin(ωx+θ) = ','roots: sin(ωx+θ) = ')+f2(q,3):L('fără rădăcini (|c/r| > 1)','no roots (|c/r| > 1)');
  $('sininfo').textContent='f(x) = '+r+'·sin('+w+'x '+(t<0?'− ':'+ ')+f2(Math.abs(t),3)+') '+(c<0?'− ':'+ ')+Math.abs(c)+' · T = 2π/ω = '+f2(T,3)+' · x₀ = '+f2(x0,3)+' · range ['+(c-r)+', '+(c+r)+'] · '+roots;
}
['sr','sw','st','sc'].forEach(i=>$(i).addEventListener('input',sine));sine();

/* ---------- vectors ---------- */
function vec(){
  const a=[+$('vax').value,+$('vay').value],b=[+$('vbx').value,+$('vby').value];
  const svg=$('vecsvg');svg.innerHTML='';const W=640,H=340,u=28,ox=W/2,oy=H/2;const g=el('g',{},svg);grid(g,W,H,ox,oy,u);
  const P=v=>[ox+v[0]*u,oy-v[1]*u];const s=[a[0]+b[0],a[1]+b[1]],d=[a[0]-b[0],a[1]-b[1]];
  const A=P(a),B=P(b),S=P(s),D=P(d);
  el('line',{x1:A[0],y1:A[1],x2:S[0],y2:S[1],stroke:'var(--red)','stroke-dasharray':'5 5','stroke-width':2},g);
  arrow(g,ox,oy,S[0],S[1],'currentColor');arrow(g,ox,oy,D[0],D[1],'var(--green)');arrow(g,ox,oy,A[0],A[1],'var(--blue)',3);arrow(g,ox,oy,B[0],B[1],'var(--red)',3);
  txt(g,A[0]+6,A[1]-6,'a',{fill:'var(--blue)','font-weight':700,'font-size':16});txt(g,B[0]+6,B[1]-6,'b',{fill:'var(--red)','font-weight':700,'font-size':16});
  txt(g,S[0]+6,S[1]+16,'a+b',{'font-weight':700});txt(g,D[0]+6,D[1]+16,'a−b',{fill:'var(--green)','font-weight':700});
  const na=Math.hypot(...a),nb=Math.hypot(...b),dot=a[0]*b[0]+a[1]*b[1],cr=a[0]*b[1]-a[1]*b[0];
  const ang=na&&nb?Math.acos(Math.max(-1,Math.min(1,dot/na/nb)))*180/Math.PI:NaN;
  $('vecinfo').innerHTML='a = ('+a+') · b = ('+b+') · ‖a‖ = '+f2(na,3)+' · ‖b‖ = '+f2(nb,3)+'<br>a+b = ('+s+') · a−b = ('+d+') · <strong>a·b = '+dot+'</strong> · '+L('unghi','angle')+' = '+(isNaN(ang)?'–':f2(ang,2)+'°')+L(' · cross (componenta z) = ',' · cross (z component) = ')+cr+(dot===0&&na&&nb?L(' · <strong>perpendiculari</strong>',' · <strong>perpendicular</strong>'):'')+(cr===0&&na&&nb?L(' · <strong>(anti)paraleli</strong>',' · <strong>(anti)parallel</strong>'):'');
}
['vax','vay','vbx','vby'].forEach(i=>$(i).addEventListener('input',vec));vec();

/* ---------- projectile ---------- */
function proj(){
  const v=+$('pv').value,th=+$('pa').value*Math.PI/180,g=9.80665;$('pvv').textContent=v;$('pav').textContent=$('pa').value+'°';
  const vx=v*Math.cos(th),vy=v*Math.sin(th),tt=vy/g,ym=vy*vy/(2*g),R=vx*2*tt;
  const svg=$('projsvg');svg.innerHTML='';const W=640,H=300,m=36,sc=Math.min((W-2*m)/Math.max(R,1),(H-2*m)/Math.max(ym,1));
  const X=x=>m+x*sc,Y=y=>H-m-y*sc;const G=el('g',{},svg);
  el('line',{x1:0,y1:Y(0),x2:W,y2:Y(0),stroke:'var(--mute)'},G);
  let d='';for(let i=0;i<=200;i++){const t=2*tt*i/200;d+=(i?'L':'M')+X(vx*t).toFixed(1)+','+Y(vy*t-g*t*t/2).toFixed(1)}
  el('path',{d,fill:'none',stroke:'var(--red)','stroke-width':3},G);
  const k=Math.min(60/v,1.2);arrow(G,X(0),Y(0),X(0)+vx*k,Y(0),'var(--blue)');arrow(G,X(0),Y(0),X(0),Y(0)-vy*k,'var(--blue)');arrow(G,X(0),Y(0),X(0)+vx*k,Y(0)-vy*k,'currentColor');
  txt(G,X(0)+vx*k+4,Y(0)-4,'v₀ₓ',{fill:'var(--blue)'});txt(G,X(0)+6,Y(0)-vy*k+4,'v₀ᵧ',{fill:'var(--blue)'});
  el('circle',{cx:X(vx*tt),cy:Y(ym),r:6,fill:'var(--blue)'},G);txt(G,X(vx*tt)+10,Y(ym)+4,L('vârf: v_y = 0','top: v_y = 0'),{'font-size':13});
  el('line',{x1:X(vx*tt),y1:Y(ym),x2:X(vx*tt),y2:Y(0),stroke:'var(--blue)','stroke-dasharray':'4 4'},G);
  $('projinfo').innerHTML='v₀ₓ = '+f2(vx,5)+' · v₀ᵧ = '+f2(vy,5)+' · <strong>t_top = '+f2(tt,5)+' s</strong> · <strong>y_max = '+f2(ym,5)+' m</strong> · '+L('Δx până în vârf','Δx to the top')+' = '+f2(vx*tt,5)+' m · range = '+f2(R,5)+' m (g = 9.80665)';
}
['pv','pa'].forEach(i=>$(i).addEventListener('input',proj));proj();

/* ---------- TRS ---------- */
const arrowPts=[[-2,1],[0,1],[1,0],[0,-1],[-2,-1],[-1,0]];
const mul=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,v,k)=>s+v*B[k][j],0)));
function trs(){
  const sx=+$('tsx').value,sy=+$('tsy').value,thd=+$('tth').value,th=thd*Math.PI/180,tx=+$('ttx').value,ty=+$('tty').value,o=$('tord').value;$('tthv').textContent=thd+'°';
  const T=[[1,0,tx],[0,1,ty],[0,0,1]],S=[[sx,0,0],[0,sy,0],[0,0,1]],R=[[Math.cos(th),-Math.sin(th),0],[Math.sin(th),Math.cos(th),0],[0,0,1]];
  const M=o==='trs'?mul(T,mul(R,S)):o==='rts'?mul(R,mul(T,S)):mul(T,mul(S,R));
  const svg=$('trssvg');svg.innerHTML='';const W=640,H=360,u=20,ox=230,oy=210;const g=el('g',{},svg);grid(g,W,H,ox,oy,u);
  const P=p=>[ox+p[0]*u,oy-p[1]*u];
  el('polygon',{points:arrowPts.map(p=>P(p).join(',')).join(' '),fill:'var(--soft)',stroke:'var(--mute)','stroke-width':2},g);
  const img=arrowPts.map(p=>[M[0][0]*p[0]+M[0][1]*p[1]+M[0][2],M[1][0]*p[0]+M[1][1]*p[1]+M[1][2]]);
  el('polygon',{points:img.map(p=>P(p).join(',')).join(' '),fill:'none',stroke:'var(--red)','stroke-width':3},g);
  const tip=P(img[2]);el('circle',{cx:tip[0],cy:tip[1],r:5,fill:'var(--red)'},g);txt(g,tip[0]+8,tip[1]-6,'C′',{fill:'var(--red)','font-weight':700});
  txt(g,ox+6,oy-28,'Arrow',{fill:'var(--mute)'});
  const tex='M='+({trs:'T\\,R\\,S',rts:'R\\,T\\,S',tsr:'T\\,S\\,R'})[o]+'=\\begin{bmatrix}'+M.map(r=>r.map(v=>f2(v,4)).join('&')).join('\\\\')+'\\end{bmatrix}';
  const note=o==='trs'?L('Analiza merge: t = (','Analysis works: t = (')+tx+', '+ty+'), sₓ = ‖col1‖, s_y = ‖col2‖.':o==='rts'?L('Orbit: translația e rotită împreună cu forma, deci ultima coloană nu mai e t.','Orbit: the translation is rotated together with the shape, so the last column is no longer t.'):L('Rotește întâi și scalează apoi: cu sₓ ≠ s_y forma se deformează (skew).','Rotate first, scale after: with sₓ ≠ s_y the shape shears (skew).');
  try{katex.render(tex,$('trsmat'),{displayMode:true,throwOnError:false});$('trsmat').insertAdjacentHTML('beforeend','<p style="margin:4px 0 0">'+note+'</p>')}catch(e){$('trsmat').textContent=M.map(r=>r.map(v=>f2(v,4)).join('  ')).join(' | ')+' — '+note}
}
['tsx','tsy','tth','ttx','tty','tord'].forEach(i=>$(i).addEventListener('input',trs));


/* ================= STUDIO ================= */
{
const sv=$('stsvg');if(sv){
const U=40,H=400,D=Math.PI/180;
const C={bg:'#000',grid:'rgba(51,255,51,0.16)',ally:'#00FFFF',en:'#FF5555',ink:'#B8FFB8',you:'#FFB000',ok:'#33FF33',mute:'rgba(51,255,51,0.55)'};
const X=x=>x*U,Y=y=>H-y*U,P=p=>[X(p[0]),Y(p[1])];
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[Math.floor(Math.random()*a.length)];
const r2=v=>Math.round(v*100)/100,dist=(p,q)=>Math.hypot(q[0]-p[0],q[1]-p[1]);
const fmt=(v,d=2)=>(+v.toFixed(d)).toString();
const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches;
let LY;
function clear(){sv.innerHTML='';LY=el('g',{},sv);el('rect',{x:0,y:0,width:640,height:400,fill:C.bg},LY);for(let i=1;i<16;i++)el('line',{x1:X(i),y1:0,x2:X(i),y2:H,stroke:C.grid,'stroke-dasharray':'1 7',keepw:1,'stroke-width':1},LY);for(let j=1;j<10;j++)el('line',{x1:0,y1:Y(j),x2:640,y2:Y(j),stroke:C.grid,'stroke-dasharray':'1 7',keepw:1,'stroke-width':1},LY)}
/* ---- ASCII sprite kit ---- */
function asc(p,rows,c,fs=14,g=LY,dx=0,dy=0){const[x,y]=P(p);const lh=fs*0.95,y0=y-(rows.length-1)*lh/2+fs*0.34;rows.forEach((r,i)=>{const t=el('text',{x:x+dx,y:y0+i*lh+dy,fill:c,'font-size':fs,'text-anchor':'middle','xml:space':'preserve',style:'white-space:pre'},g);t.textContent=r});}
function achar(a){a=((a%180)+180)%180;return a<22.5||a>=157.5?'-':a<67.5?'/':a<112.5?'|':'\\'}
function abar(p,ang,from,to,c,g=LY,ch,fs=14){const st=0.2;for(let r=from;r<=to+1e-6;r+=st){const q=[p[0]+r*Math.cos(ang*D),p[1]+r*Math.sin(ang*D)];const[x,y]=P(q);const t=el('text',{x,y:y+fs*0.34,fill:c,'font-size':fs,'text-anchor':'middle'},g);t.textContent=ch||achar(ang)}}
const ln=(p,q,c,w=2,d)=>el('line',Object.assign({x1:X(p[0]),y1:Y(p[1]),x2:X(q[0]),y2:Y(q[1]),stroke:c,'stroke-width':w,'stroke-linecap':'round'},d?{'stroke-dasharray':d}:{}),LY);
const lb=(p,t,c=C.ink,dx=0,dy=0,a='middle',s=15)=>txt(LY,X(p[0])+dx,Y(p[1])+dy,t,{fill:c,'text-anchor':a,'font-weight':700,'font-size':s});
const ring=(p,r,c,d)=>el('circle',Object.assign({cx:X(p[0]),cy:Y(p[1]),r:Math.max(r,0)*U,fill:'none',stroke:c,'stroke-width':2},d?{'stroke-dasharray':d}:{}),LY);
function arcA(p,r,a0,a1,c){const s=[X(p[0]+r*Math.cos(a0*D)),Y(p[1]+r*Math.sin(a0*D))],e=[X(p[0]+r*Math.cos(a1*D)),Y(p[1]+r*Math.sin(a1*D))];el('path',{d:'M'+s+' A'+r*U+','+r*U+' 0 '+(Math.abs(a1-a0)>180?1:0)+','+(a1>a0?0:1)+' '+e,fill:'none',stroke:c,'stroke-width':2.5},LY)}
function rmark(p,a1,a2,c){const s=0.35,q1=[p[0]+s*Math.cos(a1*D),p[1]+s*Math.sin(a1*D)],q2=[q1[0]+s*Math.cos(a2*D),q1[1]+s*Math.sin(a2*D)],q3=[p[0]+s*Math.cos(a2*D),p[1]+s*Math.sin(a2*D)];el('path',{d:'M'+P(q1)+' L'+P(q2)+' L'+P(q3),fill:'none',stroke:c,'stroke-width':1.5},LY)}
function tank(p,ang=0,name='YOU',len=0.95){const g=el('g',{},LY);
  asc(p,[".-----.","|[(@)]|","'ooooo'"],C.ally,13,g);
  abar(p,ang,0.55,Math.max(0.55,len),'#FFFFFF',g);
  if(name){const[x,y]=P(p);txt(g,x,y+34,name,{fill:C.ally,'text-anchor':'middle','font-size':12})}return g}
function enemy(p,shown=true,name){const g=el('g',{},LY);
  if(!shown){asc(p,['[ ? ]'],C.mute,14,g);return}
  asc(p,[' /^\\ ','<(X)>',' \\v/ '],C.en,13,g);if(name){const[x,y]=P(p);txt(g,x+22,y-12,name,{fill:C.en,'font-size':13})}}
function tower(p,n){asc(p,['  *  ',' /T\\ ',' |#| ','/___\\'],C.ally,12);asc(p,['  *  ','','',''],C.you,12);lb(p,n,C.ally,0,36)}
function marker(p,c=C.you){asc(p,['\\ | /','- + -','/ | \\'],c,12)}
function anim(ms,f,done){if(!motion){f(1);done&&done();return}const t0=performance.now();const st=t=>{const k=Math.min(1,(t-t0)/ms);f(k);if(k<1)requestAnimationFrame(st);else done&&done()};requestAnimationFrame(st)}
function shot(from,to,c,done){const l=ln(from,from,c,3);l.setAttribute('stroke-dasharray','2 6');l.setAttribute('stroke-width',3);anim(450,k=>{l.setAttribute('x2',X(from[0]+(to[0]-from[0])*k));l.setAttribute('y2',Y(from[1]+(to[1]-from[1])*k))},done)}
function boom(p,good){const[x,y]=P(p);const t=el('text',{x,y:y+5,fill:good?C.ok:C.en,'font-size':14,'text-anchor':'middle'},LY);t.textContent=good?'*BOOM*':'*fzz*';anim(500,k=>{t.setAttribute('font-size',14+k*12);t.setAttribute('opacity',1-k*0.6)})}
const edge=(p,a)=>{let t=40;return[p[0]+t*Math.cos(a*D),p[1]+t*Math.sin(a*D)]};
const near=(v,a,t)=>Math.abs(v-a)<=t;

/* ---------- tickets ---------- */
const TK=[
{id:'1.1',ch:1,name:'Range finder',tag:'Pythagoras',lv:3,
 brief:L('Radarul vede inamicul, dar tunul are nevoie de <strong>distanță</strong> ca să regleze încărcătura. Radarul îți dă doar cât de mult e inamicul mai la est (Δx) și mai la nord (Δy).','The radar sees the enemy, but the gun needs the <strong>distance</strong> to set the charge. The radar only tells you how far east (Δx) and how far north (Δy) the enemy is.'),
 learn:[
  [L('Tancul tău e în stânga jos, inamicul e sus. Radarul raportează două numere: <strong>Δx = 6</strong> (cât e mai la est) și <strong>Δy = 8</strong> (cât e mai la nord). Ai nevoie de distanța în linie dreaptă.','Your tank is bottom left, the enemy is up top. The radar reports two numbers: <strong>Δx = 6</strong> (how far east) and <strong>Δy = 8</strong> (how far north). You need the straight-line distance.'),()=>{tank([2,1],53);enemy([8,9]);ln([2,1],[8,9],C.mute,2,'4 6')}],
  [L('Cele două deplasări formează un <strong>triunghi dreptunghic</strong>: Δx e cateta orizontală, Δy e cea verticală, iar unghiul drept e în colțul de jos din dreapta.','The two displacements form a <strong>right triangle</strong>: Δx is the horizontal leg, Δy the vertical one, and the right angle sits in the bottom-right corner.'),()=>{tank([2,1],53);enemy([8,9]);ln([2,1],[8,1],C.ally,3,'8 5');ln([8,1],[8,9],C.ally,3,'8 5');rmark([8,1],180,90,C.ink);lb([5,1],'Δx = 6',C.ally,0,24);lb([8,5],'Δy = 8',C.ally,12,0,'start')}],
  [L('Distanța d e <strong>ipotenuza</strong>, latura din fața unghiului drept. Pitagora: \\(d^2=\\Delta x^2+\\Delta y^2\\), deci \\(d=\\sqrt{\\Delta x^2+\\Delta y^2}\\).','The distance d is the <strong>hypotenuse</strong>, the side across from the right angle. Pythagoras: \\(d^2=\\Delta x^2+\\Delta y^2\\), so \\(d=\\sqrt{\\Delta x^2+\\Delta y^2}\\).'),()=>{tank([2,1],53);enemy([8,9]);ln([2,1],[8,1],C.ally,2,'8 5');ln([8,1],[8,9],C.ally,2,'8 5');ln([2,1],[8,9],C.you,4);lb([5,5],'d',C.you,-14,0)}],
  [L('Exemplu: \\(d=\\sqrt{6^2+8^2}=\\sqrt{100}=10\\). În joc, „range ring”-ul de rază 10 din jurul tancului trece exact prin inamic. Asta o să vezi când tragi.','Example: \\(d=\\sqrt{6^2+8^2}=\\sqrt{100}=10\\). In the game, the range ring of radius 10 around the tank passes exactly through the enemy. That is what you will see when you fire.'),()=>{tank([2,1],53);ring([2,1],10,C.you);enemy([8,9]);lb([2,1],'r = 10',C.you,80,-70)}],
  [L('Dacă primești <strong>coordonate</strong> în loc de deplasări, le calculezi singur: \\(\\Delta x=x_2-x_1\\) și \\(\\Delta y=y_2-y_1\\). Semnul nu contează, pentru că se ridică la pătrat. E formula point-to-vector din lecția 4.','If you get <strong>coordinates</strong> instead of displacements, compute them yourself: \\(\\Delta x=x_2-x_1\\) and \\(\\Delta y=y_2-y_1\\). The sign does not matter because it gets squared. It is the point-to-vector formula from lesson 4.'),()=>{tank([9,6],200);enemy([3,2]);ln([9,6],[3,6],C.ally,2,'8 5');ln([3,6],[3,2],C.ally,2,'8 5');lb([6,6],'Δx = 3 − 9 = −6',C.ally,0,-12);lb([3,4],'Δy = −4',C.ally,-10,0,'end')}]],
 gen(l){let T,E,q;
  if(l===0){const[a,b]=pick([[3,4],[4,3],[6,8],[8,6]]);T=[2,1];E=[2+a,1+b];q=`Radar: enemy is <b>Δx = ${a}</b> east and <b>Δy = ${b}</b> north of you. Set the range finder.`}
  else if(l===1){const a=R(3,12),b=R(2,7);T=[2,1.5];E=[2+a,1.5+b];q=`Radar: enemy is <b>Δx = ${a}</b> east and <b>Δy = ${b}</b> north. Distance? (2 decimals)`}
  else{do{T=[R(3,13),R(2,8)];E=[R(1,15),R(1,9)]}while(dist(T,E)<4);q=`Your tank is at <b>(${T})</b>, the enemy at <b>(${E})</b>. Distance? (2 decimals)`}
  const d=dist(T,E),dx=E[0]-T[0],dy=E[1]-T[1];
  return{q,f:[['distance',d,0.02]],
   draw(v){tank(T,Math.atan2(dy,dx)/D);enemy(E);if(v){ring(T,v[0],near(v[0],d,0.02)?C.ok:C.you);}},
   fire(v){const h=near(v[0],d,0.02);boom(E,h);return h?'Range ring passes through the target: hit.':`Ring is off by ${fmt(Math.abs(v[0]-d))} units.`},
   hint:L('Δx² + Δy², apoi radical. La coordonate: întâi Δx = x₂ − x₁, Δy = y₂ − y₁.','Δx² + Δy², then the square root. With coordinates: first Δx = x₂ − x₁, Δy = y₂ − y₁.'),
   sol:`\\(\\Delta x=${dx},\\;\\Delta y=${dy}\\Rightarrow d=\\sqrt{${dx*dx}+${dy*dy}}=\\sqrt{${dx*dx+dy*dy}}\\approx${fmt(d,4)}\\)`}}},
{id:'1.2',ch:1,name:'Aim the turret',tag:'SOH CAH TOA',lv:3,
 brief:L('Acum știi distanța, dar turela trebuie rotită spre inamic. Motorul jocului vrea <strong>heading-ul θ</strong>: unghiul măsurat de la est (axa +x), în sens trigonometric (counterclockwise).','Now you know the distance, but the turret has to turn towards the enemy. The engine wants the <strong>heading θ</strong>: the angle measured from east (the +x axis), counterclockwise.'),
 learn:[
  [L('θ pornește de la direcția <strong>est</strong> (axa +x) și crește în sens trigonometric (invers acelor de ceasornic). Cu θ = 0 turela se uită spre dreapta, cu θ = 90° în sus.','θ starts at <strong>east</strong> (the +x axis) and grows counterclockwise. At θ = 0 the turret points right, at θ = 90° straight up.'),()=>{tank([3,2],37,'YOU',1.4);ln([3,2],[9,2],C.mute,2,'6 6');lb([9,2],'east, θ = 0',C.mute,0,20);arcA([3,2],1.6,0,37,C.you);lb([4.8,2.6],'θ',C.you);enemy([11,8])}],
  [L('În triunghi, privit din θ: <strong>Δy e opposite</strong>, <strong>Δx e adjacent</strong>, iar <strong>d e hypotenuse</strong>. SOH CAH TOA leagă unghiul de oricare două laturi.','In the triangle, seen from θ: <strong>Δy is opposite</strong>, <strong>Δx is adjacent</strong> and <strong>d is the hypotenuse</strong>. SOH CAH TOA links the angle to any two sides.'),()=>{tank([3,2],37);enemy([11,8]);ln([3,2],[11,2],C.ally,3,'8 5');ln([11,2],[11,8],C.en,3,'8 5');ln([3,2],[11,8],C.you,3);rmark([11,2],180,90,C.ink);arcA([3,2],1.4,0,37,C.you);lb([7,2],'adjacent Δx',C.ally,0,22);lb([11,5],'opposite Δy',C.en,10,0,'start');lb([7,5],'hypotenuse d',C.you,-14,-8,'end')}],
  [L('Dacă știi Δx și Δy, folosești TOA: \\(\\tan\\theta=\\frac{\\Delta y}{\\Delta x}\\), deci \\(\\theta=\\arctan\\frac{\\Delta y}{\\Delta x}\\). Exemplu: Δx = 8, Δy = 6 dă \\(\\theta=\\arctan0.75\\approx36.87^\\circ\\).','If you know Δx and Δy, use TOA: \\(\\tan\\theta=\\frac{\\Delta y}{\\Delta x}\\), so \\(\\theta=\\arctan\\frac{\\Delta y}{\\Delta x}\\). Example: Δx = 8, Δy = 6 gives \\(\\theta=\\arctan0.75\\approx36.87^\\circ\\).'),()=>{tank([3,2],36.87);enemy([11,8]);ln([3,2],[11,2],C.ally,2,'8 5');ln([11,2],[11,8],C.en,2,'8 5');ln([3,2],edge([3,2],36.87),C.you,2);arcA([3,2],1.4,0,36.87,C.you);lb([5.2,2.5],'36.87°',C.you,0,0,'start',13)}],
  [L('Dacă știi distanța d și o singură catetă, alegi funcția după ce două laturi ai: <strong>d și Δy</strong> → SOH: \\(\\theta=\\arcsin\\frac{\\Delta y}{d}\\). <strong>d și Δx</strong> → CAH: \\(\\theta=\\arccos\\frac{\\Delta x}{d}\\).','If you know the distance d and only one leg, pick the function by which two sides you have: <strong>d and Δy</strong> → SOH: \\(\\theta=\\arcsin\\frac{\\Delta y}{d}\\). <strong>d and Δx</strong> → CAH: \\(\\theta=\\arccos\\frac{\\Delta x}{d}\\).'),()=>{tank([3,2],36.87);enemy([11,8]);ln([3,2],[11,8],C.you,3);ln([11,2],[11,8],C.en,3,'8 5');lb([7,5],'d = 10',C.you,-14,-8,'end');lb([11,5],'Δy = 6',C.en,10,0,'start');lb([7,1],'θ = arcsin(6/10)',C.you,0,10)}],
  [L('Radiani: \\(\\theta_{rad}=\\theta^\\circ\\cdot\\frac{\\pi}{180}\\). Engine-urile lucrează de obicei în radiani: în Unity, <code>Mathf.Atan2</code> întoarce radiani și înmulțești cu <code>Mathf.Rad2Deg</code>. La nivelul 3 se cer radiani.','Radians: \\(\\theta_{rad}=\\theta^\\circ\\cdot\\frac{\\pi}{180}\\). Engines usually work in radians: in Unity, <code>Mathf.Atan2</code> returns radians and you multiply by <code>Mathf.Rad2Deg</code>. Level 3 asks for radians.'),()=>{tank([3,2],36.87);enemy([11,8]);arcA([3,2],1.4,0,36.87,C.you);lb([6,3],'36.87° = 0.6435 rad',C.you,0,0,'start')}]],
 gen(l){const T=[2.5,1.5];let E,q,th,unit='degrees',tol=0.5,given='';
  if(l===0){const a=R(3,11),b=R(2,7);E=[T[0]+a,T[1]+b];th=Math.atan2(b,a)/D;q=`Enemy at <b>Δx = ${a}</b>, <b>Δy = ${b}</b>. Heading θ in degrees?`}
  else{const t=R(20,70),d=R(6,9);E=[T[0]+d*Math.cos(t*D),T[1]+d*Math.sin(t*D)];
   if(l===1){const dy=r2(E[1]-T[1]);th=Math.asin(dy/d)/D;E=[T[0]+d*Math.cos(th*D),T[1]+dy];q=`Enemy is <b>${d}</b> away and <b>${dy}</b> north of you (to the east). Heading θ in degrees?`;given=`\\(\\theta=\\arcsin\\frac{${dy}}{${d}}\\)`}
   else{const dx=r2(E[0]-T[0]);th=Math.acos(dx/d);E=[T[0]+dx,T[1]+d*Math.sin(th)];unit='rad';tol=0.01;q=`Enemy is <b>${d}</b> away and <b>${dx}</b> east of you (to the north). Heading θ in <b>radians</b>?`;given=`\\(\\theta=\\arccos\\frac{${dx}}{${d}}\\)`}}
  const tdeg=unit==='rad'?th/D:th;
  return{q,f:[['θ ('+unit+')',th,tol]],
   draw(v){const a=v?(unit==='rad'?v[0]/D:v[0]):0;tank(T,a,'YOU',1.1);enemy(E);if(v)ln(T,edge(T,a),near(v[0],th,tol)?C.ok:C.you,2,'2 5')},
   fire(v){const a=unit==='rad'?v[0]/D:v[0],h=near(v[0],th,tol);const fl=h?E:edge(T,a);boom(h?E:[T[0]+dist(T,E)*Math.cos(a*D),T[1]+dist(T,E)*Math.sin(a*D)],h);return h?'Turret on target: hit.':`Off by ${fmt(Math.abs(a-tdeg),1)}°. `+(Math.abs(a-tdeg)>20?'Check which sides you used.':'Close!')},
   hint:l===0?'tan θ = opposite / adjacent = Δy / Δx.':l===1?L('Ai d (hypotenuse) și Δy (opposite): SOH.','You have d (hypotenuse) and Δy (opposite): SOH.'):L('Ai d (hypotenuse) și Δx (adjacent): CAH. Apoi convertește în radiani.','You have d (hypotenuse) and Δx (adjacent): CAH. Then convert to radians.'),
   sol:(l===0?`\\(\\theta=\\arctan\\frac{${E[1]-T[1]}}{${E[0]-T[0]}}\\approx${fmt(th,2)}^\\circ\\)`:given+`\\(\\approx${fmt(th,4)}\\)`+(unit==='rad'?' rad':'°'))}}},
{id:'1.3',ch:1,name:'Tower triangulation',tag:'Law of Sines',lv:3,
 brief:L('Inamicul e ascuns în ceață. Două turnuri de observație, A și B, îl văd sub două unghiuri față de linia dintre ele. Combină cele două observații și pune inamicul pe hartă.','The enemy is hidden in the fog. Two watchtowers, A and B, see it at two angles relative to the line between them. Combine both sightings and put the enemy on the map.'),
 learn:[
  [L('Turnurile A și B sunt la distanța <strong>c = 9</strong>. A vede inamicul la <strong>α = 50°</strong> față de bază, iar B la <strong>β = 60°</strong>. Știi doar direcțiile, nu și distanțele.','Towers A and B are <strong>c = 9</strong> apart. A sees the enemy at <strong>α = 50°</strong> from the baseline, B at <strong>β = 60°</strong>. You only know directions, not distances.'),()=>{tower([2,1.5],'A');tower([11,1.5],'B');ln([2,1.5],[11,1.5],C.ally,3);lb([6.5,1.5],'c = 9',C.ally,0,22);ln([2,1.5],edge([2,1.5],50),C.you,2,'6 6');ln([11,1.5],edge([11,1.5],120),C.you,2,'6 6');enemy([7.331,7.854],false)}],
  [L('Cele trei puncte formează un triunghi. Știi două unghiuri, deci îl afli și pe al treilea: \\(\\gamma=180^\\circ-50^\\circ-60^\\circ=70^\\circ\\), în punctul E.','The three points form a triangle. You know two angles, so you also know the third: \\(\\gamma=180^\\circ-50^\\circ-60^\\circ=70^\\circ\\), at point E.'),()=>{tower([2,1.5],'A');tower([11,1.5],'B');el('polygon',{points:[[2,1.5],[11,1.5],[7.331,7.854]].map(P).join(' '),fill:'rgba(125,177,255,0.12)',stroke:C.ally,'stroke-width':2},LY);arcA([2,1.5],1.2,0,50,C.you);arcA([11,1.5],1.2,120,180,C.you);arcA([7.331,7.854],1,230,300,C.you);lb([3.6,2.1],'α',C.you);lb([9.5,2.1],'β',C.you);lb([7.33,6.4],'γ',C.you);enemy([7.331,7.854],false)}],
  [L('Perechile opuse: baza <strong>c</strong> e vizavi de γ, <strong>b = AE</strong> e vizavi de β, iar <strong>a = BE</strong> e vizavi de α. Perechea completă e (c, γ): știi și latura, și unghiul.','The opposite pairs: the baseline <strong>c</strong> faces γ, <strong>b = AE</strong> faces β and <strong>a = BE</strong> faces α. The complete pair is (c, γ): you know both the side and the angle.'),()=>{tower([2,1.5],'A');tower([11,1.5],'B');ln([2,1.5],[11,1.5],C.ally,3);ln([2,1.5],[7.331,7.854],C.you,3);ln([11,1.5],[7.331,7.854],C.en,3);lb([6.5,1.5],'c ↔ γ',C.ally,0,22);lb([4.5,5],'b ↔ β',C.you,-10,0,'end');lb([9.5,5],'a ↔ α',C.en,10,0,'start');enemy([7.331,7.854],false)}],
  ['Law of Sines: \\(\\frac{b}{\\sin\\beta}=\\frac{c}{\\sin\\gamma}\\), deci \\(b=\\frac{c\\,\\sin\\beta}{\\sin\\gamma}=\\frac{9\\sin60^\\circ}{\\sin70^\\circ}\\approx8.29\\). Analog \\(a=\\frac{c\\sin\\alpha}{\\sin\\gamma}\\approx7.34\\).',()=>{tower([2,1.5],'A');tower([11,1.5],'B');ln([2,1.5],[7.331,7.854],C.you,3);lb([4.5,5],'b ≈ 8.29',C.you,-10,0,'end');ln([11,1.5],edge([11,1.5],120),C.mute,2,'6 6');enemy([7.331,7.854])}],
  [L('Ca să-l pui pe hartă, pleci din A pe direcția α și mergi distanța b. E descompunerea trigonometrică: \\(E=A+b(\\cos\\alpha,\\,\\sin\\alpha)=(2+8.29\\cos50^\\circ,\\;1.5+8.29\\sin50^\\circ)\\approx(7.33,\\,7.85)\\).','To put it on the map, start at A in direction α and walk the distance b. That is trigonometric decomposition: \\(E=A+b(\\cos\\alpha,\\,\\sin\\alpha)=(2+8.29\\cos50^\\circ,\;1.5+8.29\\sin50^\\circ)\\approx(7.33,\\,7.85)\\).'),()=>{tower([2,1.5],'A');tower([11,1.5],'B');ln([2,1.5],[7.331,1.5],C.ally,2,'8 5');ln([7.331,1.5],[7.331,7.854],C.ally,2,'8 5');ln([2,1.5],[7.331,7.854],C.you,3);lb([4.6,1.5],'b·cos α',C.ally,0,22);lb([7.33,4.6],'b·sin α',C.ally,10,0,'start');enemy([7.331,7.854])}]],
 gen(l){let A=[2,1.5],c,al,be,ga,b,a,E;do{c=R(6,11);al=R(35,75);be=R(35,75);ga=180-al-be;b=c*Math.sin(be*D)/Math.sin(ga*D);a=c*Math.sin(al*D)/Math.sin(ga*D);E=[A[0]+b*Math.cos(al*D),A[1]+b*Math.sin(al*D)]}while(ga<30||E[1]>9.2||E[0]>15);
  const B=[A[0]+c,A[1]];
  const f=l===0?[['γ (degrees)',ga,0.2],['b = |AE|',b,0.02]]:l===1?[['b = |AE|',b,0.02],['a = |BE|',a,0.02]]:[['b = |AE|',b,0.02],['E x',E[0],0.03],['E y',E[1],0.03]];
  return{q:`Towers A(${A}) and B(${B}), baseline <b>c = ${c}</b>. A sees the enemy at <b>α = ${al}°</b>, B at <b>β = ${be}°</b>.`+(l===2?' Place the enemy: give its coordinates.':''),f,
   draw(v){tower(A,'A');tower(B,'B');ln(A,B,C.ally,3);lb([(A[0]+B[0])/2,A[1]],'c = '+c,C.ally,0,22);ln(A,edge(A,al),C.mute,2,'6 6');ln(B,edge(B,180-be),C.mute,2,'6 6');
     if(v){const bv=l===0?v[1]:v[0];const M=l===2?[v[1],v[2]]:[A[0]+bv*Math.cos(al*D),A[1]+bv*Math.sin(al*D)];const h=dist(M,E)<0.06;enemy(E,true);marker(M,h?C.ok:C.you)}else enemy(E,false)},
   fire(v){const bv=l===0?v[1]:v[0];const M=l===2?[v[1],v[2]]:[A[0]+bv*Math.cos(al*D),A[1]+bv*Math.sin(al*D)];const h=dist(M,E)<0.06;boom(M,h);return h?'Enemy located: hit.':`Your marker is ${fmt(dist(M,E))} units from the enemy.`},
   hint:L('γ = 180° − α − β. Latura căutată stă vizavi de unghiul ei: b ↔ β, a ↔ α. Pentru coordonate: A + b(cos α, sin α).','γ = 180° − α − β. The side you want faces its own angle: b ↔ β, a ↔ α. For coordinates: A + b(cos α, sin α).'),
   sol:`\\(\\gamma=180^\\circ-${al}^\\circ-${be}^\\circ=${ga}^\\circ\\); \\(b=\\frac{${c}\\sin${be}^\\circ}{\\sin${ga}^\\circ}\\approx${fmt(b,4)}\\); \\(a=\\frac{${c}\\sin${al}^\\circ}{\\sin${ga}^\\circ}\\approx${fmt(a,4)}\\); \\(E=(${A[0]}+b\\cos${al}^\\circ,\\;${A[1]}+b\\sin${al}^\\circ)\\approx(${fmt(E[0],3)},\\,${fmt(E[1],3)})\\)`}}},
{id:'1.4',ch:1,name:'Supply run',tag:'Law of Cosines',lv:3,
 brief:L('Un camion de aprovizionare pleacă din bază, merge pe un drum, virează și merge pe altul. Radioul are rază limitată, așa că trebuie să știi cât de departe e acum de bază.','A supply truck leaves the base, drives along one road, turns and drives along another. The radio has a limited range, so you need to know how far from base it is now.'),
 learn:[
  [L('Camionul pleacă din baza O, merge <strong>b = 7</strong>, virează la stânga cu 70° și mai merge <strong>a = 5</strong>. Distanța în linie dreaptă până la bază, c, nu se vede direct.','The truck leaves base O, drives <strong>b = 7</strong>, turns left by 70° and drives <strong>a = 5</strong> more. The straight-line distance back to base, c, is not visible directly.'),()=>{const O=[2,2],P1=[2+7*Math.cos(10*D),2+7*Math.sin(10*D)],P2=[P1[0]+5*Math.cos(80*D),P1[1]+5*Math.sin(80*D)];tower(O,'O');ln(O,P1,C.ally,3);ln(P1,P2,C.ally,3);ln(O,P2,C.you,2,'6 6');marker(P2,C.you);lb([5.5,2.2],'b = 7',C.ally,0,24);lb([9.5,5],'a = 5',C.ally,12,0,'start');lb([5.6,5.4],'c = ?',C.you,-6,0,'end')}],
  [L('O, P₁ și P₂ formează un triunghi. Știi două laturi (b și a) și <strong>unghiul dintre ele</strong>, γ, în P₁: e cazul SAS, deci folosești Law of Cosines.','O, P₁ and P₂ form a triangle. You know two sides (b and a) and <strong>the angle between them</strong>, γ, at P₁: that is SAS, so use the Law of Cosines.'),()=>{const O=[2,2],P1=[2+7*Math.cos(10*D),2+7*Math.sin(10*D)],P2=[P1[0]+5*Math.cos(80*D),P1[1]+5*Math.sin(80*D)];el('polygon',{points:[O,P1,P2].map(P).join(' '),fill:'rgba(125,177,255,0.12)',stroke:C.ally,'stroke-width':2},LY);tower(O,'O');arcA(P1,1,80,190,C.you);lb(P1,'γ',C.you,-30,-20)}],
  [L('\\(c^2=a^2+b^2-2ab\\cos\\gamma\\). E Pitagora cu termen de corecție: dacă γ = 90° corecția dispare, iar dacă γ e mai mare de 90°, c iese mai lungă.','\\(c^2=a^2+b^2-2ab\\cos\\gamma\\). It is Pythagoras with a correction term: at γ = 90° the correction vanishes, and when γ is larger than 90°, c comes out longer.'),()=>{const O=[2,2],P1=[2+7*Math.cos(10*D),2+7*Math.sin(10*D)],P2=[P1[0]+5*Math.cos(80*D),P1[1]+5*Math.sin(80*D)];tower(O,'O');ln(O,P1,C.ally,3);ln(P1,P2,C.ally,3);ln(O,P2,C.you,3);lb([5.6,5.4],'c² = a² + b² − 2ab·cos γ',C.you,-6,0,'end',14)}],
  [L('<strong>Capcana:</strong> camionul virează cu <strong>t = 70°</strong>, dar unghiul <em>din triunghi</em> e \\(\\gamma=180^\\circ-t=110^\\circ\\), nu 70°! Atunci \\(c^2=25+49-70\\cos110^\\circ\\approx97.94\\), deci \\(c\\approx9.90\\).','<strong>The trap:</strong> the truck turns by <strong>t = 70°</strong>, but the angle <em>inside the triangle</em> is \\(\\gamma=180^\\circ-t=110^\\circ\\), not 70°! Then \\(c^2=25+49-70\\cos110^\\circ\\approx97.94\\), so \\(c\\approx9.90\\).'),()=>{const O=[2,2],P1=[2+7*Math.cos(10*D),2+7*Math.sin(10*D)],P2=[P1[0]+5*Math.cos(80*D),P1[1]+5*Math.sin(80*D)];tower(O,'O');ln(O,P1,C.ally,3);ln(P1,P2,C.ally,3);ln(P1,[P1[0]+3*Math.cos(10*D),P1[1]+3*Math.sin(10*D)],C.mute,2,'4 5');arcA(P1,1.3,10,80,C.en);lb(P1,'t = 70° (virajul)',C.en,40,-10,'start',13);arcA(P1,0.8,80,190,C.you);lb(P1,'γ = 110°',C.you,-40,-38,'end',13);ring(O,9.9,C.you,'5 5');marker(P2,C.ok)}],
  [L('Invers (SSS): dacă știi toate trei distanțele, afli un unghi. Pentru unghiul de la bază, dintre primul drum și drumul direct: \\(\\cos\\angle O=\\frac{b^2+c^2-a^2}{2bc}\\). Latura din fața unghiului căutat e cea cu minus.','The reverse (SSS): if you know all three distances you can find an angle. For the angle at the base, between the first road and the direct line: \\(\\cos\\angle O=\\frac{b^2+c^2-a^2}{2bc}\\). The side opposite the angle you want gets the minus.'),()=>{const O=[2,2],P1=[2+7*Math.cos(10*D),2+7*Math.sin(10*D)],P2=[P1[0]+5*Math.cos(80*D),P1[1]+5*Math.sin(80*D)];tower(O,'O');ln(O,P1,C.ally,3);ln(P1,P2,C.ally,3);ln(O,P2,C.you,3);arcA(O,1.2,10,10+Math.atan2(P2[1]-2,P2[0]-2)/D-10,C.you);lb(O,'∠O ?',C.you,60,-20,'start');lb([5.5,2.2],'b',C.ally,0,24);lb([(P1[0]+P2[0])/2,(P1[1]+P2[1])/2],'a',C.ally,14,0,'start');lb([(2+P2[0])/2,(2+P2[1])/2],'c',C.you,-12,0,'end')}]],
 gen(l){let O=[2,2],b,a,h1,t,P1,P2;do{b=R(4,8);a=R(3,7);h1=R(0,35);t=R(40,140);P1=[O[0]+b*Math.cos(h1*D),O[1]+b*Math.sin(h1*D)];P2=[P1[0]+a*Math.cos((h1+t)*D),P1[1]+a*Math.sin((h1+t)*D)]}while(P2[0]<0.6||P2[0]>15.4||P2[1]>9.4||P2[1]<0.6||P1[0]>15.4||P1[1]>9.4);
  const ga=180-t,c=dist(O,P2),angO=Math.acos((b*b+c*c-a*a)/(2*b*c))/D,cr=r2(c);
  const q=l===0?`Leg 1: <b>b = ${b}</b>. Leg 2: <b>a = ${a}</b>. The angle between the two legs (inside the triangle) is <b>γ = ${ga}°</b>. Distance back to base?`:l===1?`Leg 1: <b>b = ${b}</b>. The truck turns <b>left by ${t}°</b>, then drives <b>a = ${a}</b>. Distance back to base?`:`Leg 1: <b>b = ${b}</b>, leg 2: <b>a = ${a}</b>, the direct distance back is <b>c = ${cr}</b>. Angle at the base between leg 1 and the direct line (degrees)?`;
  const angO2=Math.acos((b*b+cr*cr-a*a)/(2*b*cr))/D;
  return{q,f:l<2?[['c',c,0.02]]:[['∠O (degrees)',angO2,0.3]],
   draw(v){tower(O,'O');ln(O,P1,C.ally,3);ln(P1,P2,C.ally,3);asc(P2,['[TRK]','o--o'],C.you,11);lb(P2,'truck',C.you,0,-14,'middle',12);
     if(v){if(l<2){ring(O,v[0],near(v[0],c,0.02)?C.ok:C.you)}else{ln(O,edge(O,h1+v[0]),near(v[0],angO2,0.3)?C.ok:C.you,2,'3 5')}}},
   fire(v){const h=l<2?near(v[0],c,0.02):near(v[0],angO2,0.3);boom(P2,h);return h?'Radio link established.':(l<2?`Off by ${fmt(Math.abs(v[0]-c))}. `+(l===1&&near(v[0],Math.sqrt(a*a+b*b-2*a*b*Math.cos(t*D)),0.05)?L('Ai folosit virajul t în loc de γ = 180° − t!','You used the turn t instead of γ = 180° − t!'):''):`Off by ${fmt(Math.abs(v[0]-angO2),1)}°.`)},
   hint:l===0?'c² = a² + b² − 2ab·cos γ.':l===1?L('Unghiul din triunghi e γ = 180° − viraj.','The angle inside the triangle is γ = 180° − turn.'):L('cos ∠O = (b² + c² − a²) / (2bc): latura din fața lui O e a.','cos ∠O = (b² + c² − a²) / (2bc): the side opposite O is a.'),
   sol:l<2?`\\(\\gamma=${ga}^\\circ\\); \\(c^2=${a}^2+${b}^2-2\\cdot${a}\\cdot${b}\\cos${ga}^\\circ\\approx${fmt(c*c,3)}\\Rightarrow c\\approx${fmt(c,4)}\\)`:`\\(\\cos\\angle O=\\frac{${b}^2+${cr}^2-${a}^2}{2\\cdot${b}\\cdot${cr}}\\Rightarrow\\angle O\\approx${fmt(angO2,2)}^\\circ\\)`}}},
{id:'1.5',ch:1,name:'Minefield zone',tag:'Area ½ab sin γ',lv:2,
 brief:L('Inginerii au marcat o zonă minată triunghiulară. Ca să estimeze câte mine sunt, au nevoie de <strong>aria</strong> ei.','The engineers have marked a triangular minefield. To estimate how many mines there are, they need its <strong>area</strong>.'),
 learn:[
  [L('Aria oricărui triunghi e ½ · bază · înălțime. Iei baza a și duci înălțimea h din vârful opus.','The area of any triangle is ½ · base · height. Take base a and drop the height h from the opposite vertex.'),()=>{const A=[3,2],B=[12,2],Cc=[6,7];el('polygon',{points:[A,B,Cc].map(P).join(' '),fill:'rgba(255,92,138,0.18)',stroke:C.en,'stroke-width':2},LY);ln(Cc,[6,2],C.you,2,'6 5');rmark([6,2],0,90,C.ink);lb([6,4.5],'h',C.you,12,0,'start');lb([7.5,2],L('a (bază)','a (base)'),C.ally,0,22)}],
  [L('Înălțimea e o catetă într-un triunghi dreptunghic care are ipotenuza b. Deci \\(h=b\\sin\\gamma\\), unde γ e unghiul dintre a și b.','The height is a leg in a right triangle whose hypotenuse is b. So \\(h=b\\sin\\gamma\\), where γ is the angle between a and b.'),()=>{const A=[3,2],B=[12,2],Cc=[6,7];el('polygon',{points:[A,B,Cc].map(P).join(' '),fill:'rgba(255,92,138,0.18)',stroke:C.en,'stroke-width':2},LY);ln(Cc,[6,2],C.you,2,'6 5');ln(B,Cc,C.ally,3);arcA(B,1.2,180,180-Math.atan2(5,6)/D,C.you);lb(B,'γ',C.you,-60,-8);lb([9,4.5],'b',C.ally,12,0,'start');lb([6,4.5],'h = b·sin γ',C.you,-10,0,'end')}],
  [L('De aici \\(A=\\tfrac12\\,a\\,b\\sin\\gamma\\): două laturi și unghiul <strong>dintre</strong> ele. Dacă știi doar cele trei laturi, afli întâi unghiul cu Law of Cosines (ca la Supply run) și apoi aria.','Hence \\(A=\\tfrac12\\,a\\,b\\sin\\gamma\\): two sides and the angle <strong>between</strong> them. If you only know the three sides, first find the angle with the Law of Cosines (as in Supply run), then the area.'),()=>{const A=[3,2],B=[12,2],Cc=[6,7];el('polygon',{points:[A,B,Cc].map(P).join(' '),fill:'rgba(255,92,138,0.25)',stroke:C.en,'stroke-width':2},LY);lb([7,3.6],'A = ½·a·b·sin γ',C.ink)}]],
 gen(l){let a,b,c,g,area,q;
  if(l===0){a=R(5,11);b=R(4,8);g=R(35,140);area=0.5*a*b*Math.sin(g*D);c=Math.sqrt(a*a+b*b-2*a*b*Math.cos(g*D));q=`Zone sides <b>a = ${a}</b> and <b>b = ${b}</b>, angle between them <b>γ = ${g}°</b>. Area?`}
  else{do{a=R(5,11);b=R(4,9);c=R(4,11)}while(a+b<=c+1||a+c<=b+1||b+c<=a+1);g=Math.acos((a*a+b*b-c*c)/(2*a*b))/D;area=0.5*a*b*Math.sin(g*D);q=`Zone sides <b>${a}</b>, <b>${b}</b> and <b>${c}</b>. Area?`}
  const s=8/Math.max(a,b,c);const Bp=[3,2],Cp=[3+a*s,2],Ap=[Cp[0]-b*s*Math.cos(g*D),2+b*s*Math.sin(g*D)];
  return{q,f:[['area',area,0.05]],
   draw(v){el('polygon',{points:[Bp,Cp,Ap].map(P).join(' '),fill:v?(near(v[0],area,0.05)?'rgba(125,255,168,0.25)':'rgba(255,209,102,0.25)'):'rgba(255,92,138,0.18)',stroke:C.en,'stroke-width':2},LY);lb([(Bp[0]+Cp[0])/2,2],'a = '+a,C.ally,0,22);lb([(Cp[0]+Ap[0])/2,(Cp[1]+Ap[1])/2],'b = '+b,C.ally,14,0,'start');if(l===1)lb([(Bp[0]+Ap[0])/2,(Bp[1]+Ap[1])/2],'c = '+c,C.ally,-14,0,'end');else{arcA(Cp,1,180-g,180,C.you);lb(Cp,g+'°',C.you,-56,-10)}},
   fire(v){const h=near(v[0],area,0.05);return h?`Survey accepted: about ${Math.round(area*3)} mines (3 per unit²).`:`Area off by ${fmt(Math.abs(v[0]-area))}.`},
   hint:l===0?'½·a·b·sin γ.':L('Întâi cos γ = (a² + b² − c²)/(2ab), apoi ½·a·b·sin γ.','First cos γ = (a² + b² − c²)/(2ab), then ½·a·b·sin γ.'),
   sol:(l===1?`\\(\\cos\\gamma=\\frac{${a}^2+${b}^2-${c}^2}{2\\cdot${a}\\cdot${b}}\\Rightarrow\\gamma\\approx${fmt(g,2)}^\\circ\\); `:'')+`\\(A=\\tfrac12\\cdot${a}\\cdot${b}\\sin${fmt(g,2)}^\\circ\\approx${fmt(area,4)}\\)`}}},
/* ---- chapter 2 ---- */
{id:'2.1',ch:2,name:'Barrel tip',tag:'Unit circle',lv:3,
 brief:L('Proiectilul trebuie să apară din <strong>vârful țevii</strong>, nu din centrul tancului. Țeava are lungimea r și se rotește cu θ, iar tu calculezi unde e vârful.','The shell must spawn at the <strong>tip of the barrel</strong>, not at the centre of the tank. The barrel has length r and is rotated by θ; you compute where the tip is.'),
 learn:[
  [L('Centrul turelei e în C, iar țeava de lungime r = 3 se rotește cu unghiul θ. Vârful țevii se plimbă pe un cerc de rază r.','The turret centre is at C and the barrel of length r = 3 rotates by the angle θ. The tip of the barrel travels on a circle of radius r.'),()=>{tank([8,5],40,'',3);ring([8,5],3,C.mute,'5 6');marker([8+3*Math.cos(40*D),5+3*Math.sin(40*D)])}],
  [L('Pe cercul unitate (r = 1), punctul de la unghiul θ e \\((\\cos\\theta,\\sin\\theta)\\). Cercul tău e de r ori mai mare, deci vârful e la \\((r\\cos\\theta,\\;r\\sin\\theta)\\) față de C.','On the unit circle (r = 1) the point at angle θ is \\((\\cos\\theta,\\sin\\theta)\\). Your circle is r times bigger, so the tip is at \\((r\\cos\\theta,\;r\\sin\\theta)\\) relative to C.'),()=>{const T=[8+3*Math.cos(40*D),5+3*Math.sin(40*D)];tank([8,5],40,'',3);ring([8,5],3,C.mute,'5 6');ln([8,5],[T[0],5],C.ally,4);ln([T[0],5],T,C.en,4);lb([9.2,5],'r·cos θ',C.ally,0,22);lb([T[0],6],'r·sin θ',C.en,10,0,'start');marker(T)}],
  [L('Formula merge în <strong>orice cadran</strong>, pentru că cos și sin își aduc singure semnul. Exemplu: θ = 150°, r = 2 dă \\((2\\cos150^\\circ,2\\sin150^\\circ)=(-\\sqrt3,\\,1)\\approx(-1.732,\\,1)\\).','The formula works in <strong>every quadrant</strong> because cos and sin bring their own sign. Example: θ = 150°, r = 2 gives \\((2\\cos150^\\circ,2\\sin150^\\circ)=(-\\sqrt3,\\,1)\\approx(-1.732,\\,1)\\).'),()=>{const T=[8+2*Math.cos(150*D),5+2*Math.sin(150*D)];tank([8,5],150,'',2);ring([8,5],2,C.mute,'5 6');ln([8,5],[T[0],5],C.ally,4);ln([T[0],5],T,C.en,4);lb([7.1,5],'−1.732',C.ally,0,22);lb(T,'(−1.732, 1)',C.you,-10,-12,'end');['Q1 + +','Q2 − +','Q3 − −','Q4 + −'].forEach((t,i)=>lb([8+3.6*Math.cos((45+90*i)*D),5+3.6*Math.sin((45+90*i)*D)],t,C.mute,0,0,'middle',13))}],
  [L('Dacă turela nu e în origine, aduni centrul: \\(T=C+(r\\cos\\theta,\\;r\\sin\\theta)\\). Exemplu: C = (8, 5), r = 2, θ = 150° dă T ≈ (6.268, 6).','If the turret is not at the origin, add the centre: \\(T=C+(r\\cos\\theta,\;r\\sin\\theta)\\). Example: C = (8, 5), r = 2, θ = 150° gives T ≈ (6.268, 6).'),()=>{const T=[8+2*Math.cos(150*D),5+2*Math.sin(150*D)];tank([8,5],150,'',2);ring([8,5],2,C.mute,'5 6');marker(T);lb(T,'(6.268, 6)',C.you,-10,-14,'end');lb([8,5],'C (8, 5)',C.ally,0,40)}]],
 gen(l){let th;do{th=l===0?R(10,80):R(100,350)}while(th%30===0||th%45===0||(l>0&&Math.abs(th%90)<8));const r=R(2,4);const Cc=l===2?[R(5,11),R(4,6)]:[8,5];
  const tx=r*Math.cos(th*D),ty=r*Math.sin(th*D),T=[Cc[0]+tx,Cc[1]+ty];
  return{q:l===2?`Turret centre <b>C = (${Cc})</b>, barrel length <b>r = ${r}</b>, angle <b>θ = ${th}°</b>. World coordinates of the tip?`:`Barrel length <b>r = ${r}</b>, angle <b>θ = ${th}°</b>. Tip coordinates <b>relative to the turret centre</b>?`,
   f:l===2?[['tip x',T[0],0.02],['tip y',T[1],0.02]]:[['x',tx,0.02],['y',ty,0.02]],
   draw(v){tank(Cc,th,'',r);ring(Cc,r,C.mute,'5 6');if(v){const M=l===2?v:[Cc[0]+v[0],Cc[1]+v[1]];marker(M,dist(M,T)<0.04?C.ok:C.you)}},
   fire(v){const M=l===2?v:[Cc[0]+v[0],Cc[1]+v[1]];const h=dist(M,T)<0.04;if(h)shot(T,edge(T,th),C.ok);boom(M,h);return h?'Shell spawns at the tip: fired.':'Shell spawned '+fmt(dist(M,T))+' units away from the tip.'+((Math.sign(v[0])!==Math.sign(l===2?T[0]-Cc[0]:tx))?L(' Verifică semnele cadranului.',' Check the signs of the quadrant.'):'')},
   hint:'(r·cos θ, r·sin θ). La nivelul 3 adaugi coordonatele centrului.',
   sol:`\\((${r}\\cos${th}^\\circ,\\;${r}\\sin${th}^\\circ)\\approx(${fmt(tx,4)},\\,${fmt(ty,4)})\\)`+(l===2?` + C \\(=(${fmt(T[0],4)},\\,${fmt(T[1],4)})\\)`:'')}}},
{id:'2.2',ch:2,name:'Radar calibration',tag:'Exact values',lv:3,need:3,
 brief:L('Firmware-ul radarului nu are calculator. Pentru unghiurile de calibrare trebuie să-i dai <strong>valori exacte</strong>, cum ai face și la partea de examen pe hârtie.','The radar firmware has no calculator. For the calibration angles you have to give it <strong>exact values</strong>, just as on the paper part of the exam.'),
 learn:[
  [L('Regula jocului: în răspuns <strong>nu ai voie</strong> cu sin, cos sau tan. Scrii valoarea exactă, de exemplu <code>sqrt(3)/2</code>, <code>-sqrt(2)/2</code> sau <code>1/2</code>.','The rule of this game: your answer <strong>may not</strong> contain sin, cos or tan. Write the exact value, e.g. <code>sqrt(3)/2</code>, <code>-sqrt(2)/2</code> or <code>1/2</code>.'),()=>radar(30,null)],
  [L('Valorile de bază, pentru unghiurile de 0°, 30°, 45°, 60° și 90°:<br>sin: 0, 1/2, √2/2, √3/2, 1<br>cos: 1, √3/2, √2/2, 1/2, 0<br>tan: 0, √3/3, 1, √3, nedefinit<br>Truc: sinusul crește ca √0/2, √1/2, √2/2, √3/2, √4/2.','The base values for 0°, 30°, 45°, 60° and 90°:<br>sin: 0, 1/2, √2/2, √3/2, 1<br>cos: 1, √3/2, √2/2, 1/2, 0<br>tan: 0, √3/3, 1, √3, undefined<br>Trick: the sine grows as √0/2, √1/2, √2/2, √3/2, √4/2.'),()=>radar(60,'both')],
  [L('Unghiurile înrudite: iei <strong>unghiul de referință</strong> (cât de departe e de axa x) și pui <strong>semnul cadranului</strong>. Q1: toate +, Q2: doar sin +, Q3: doar tan +, Q4: doar cos +. Exemplu: cos 225° = −√2/2.','Related angles: take the <strong>reference angle</strong> (how far from the x-axis) and add the <strong>sign of the quadrant</strong>. Q1: all +, Q2: only sin +, Q3: only tan +, Q4: only cos +. Example: cos 225° = −√2/2.'),()=>radar(225,'both')],
  [L('Unghiurile negative: \\(\\sin(-\\alpha)=-\\sin\\alpha\\) și \\(\\cos(-\\alpha)=\\cos\\alpha\\). Cele peste 360° le reduci, scăzând 360°.','Negative angles: \\(\\sin(-\\alpha)=-\\sin\\alpha\\) and \\(\\cos(-\\alpha)=\\cos\\alpha\\). Reduce angles above 360° by subtracting 360°.'),()=>radar(-60,'both')]],
 gen(l){const A=l===0?[0,30,45,60,90]:l===1?[120,135,150,180,210,225,240,270,300,315,330]:[-30,-45,-60,-120,-135,-150,390,405,240,315];const a=pick(A);
  const fn=l===2?pick(['sin','cos','tan']):pick(['sin','cos']);
  let val=fn==='sin'?Math.sin(a*D):fn==='cos'?Math.cos(a*D):Math.tan(a*D);if(Math.abs(val)<1e-12)val=0;
  if(fn==='tan'&&Math.abs(Math.cos(a*D))<1e-9)return this.gen(l);
  return{q:`Calibration angle <b>${a}°</b>: give the exact <b>${fn}(${a}°)</b>.`,f:[[fn+'('+a+'°)',val,0.0005]],exact:1,
   draw(v){radar(a,fn==='sin'?'sin':fn==='cos'?'cos':'both')},
   fire(v){const h=near(v[0],val,0.0005);return h?'Calibrated.':'Wrong value. Check the reference angle and the sign of the quadrant.'},
   hint:L('Unghiul de referință (până la axa x) + semnul cadranului.','The reference angle (to the x-axis) + the sign of the quadrant.'),
   sol:`\\(${fn}(${a}^\\circ)\\approx${fmt(val,5)}\\)`}}},
{id:'2.3',ch:2,name:'Drone patrol',tag:'Rotation formula',lv:3,
 brief:L('Drona de pază patrulează pe un cerc în jurul bazei. Jocul trebuie să știe unde ajunge după ce se rotește cu un unghi β.','The guard drone patrols a circle around the base. The game needs to know where it ends up after rotating by an angle β.'),
 learn:[
  [L('Baza e în origine, iar drona e în P(x, y). Ea se rotește cu β pe cercul pe care se află deja, deci distanța r rămâne aceeași.','The base is at the origin and the drone at P(x, y). It rotates by β along the circle it is already on, so the distance r stays the same.'),()=>drone([3,1],40,null)],
  [L('Scrii P în formă polară: \\(P=(r\\cos\\alpha,\\,r\\sin\\alpha)\\). După rotație: \\(P\'=(r\\cos(\\alpha+\\beta),\\,r\\sin(\\alpha+\\beta))\\).','Write P in polar form: \\(P=(r\\cos\\alpha,\\,r\\sin\\alpha)\\). After the rotation: \\(P\'=(r\\cos(\\alpha+\\beta),\\,r\\sin(\\alpha+\\beta))\\).'),()=>drone([3,1],40,'polar')],
  [L('Desfaci cu formulele sumei (cos(α+β) = cos α cos β − sin α sin β etc.), iar x = r cos α și y = r sin α apar la loc:<br>\\(x\'=x\\cos\\beta-y\\sin\\beta\\)<br>\\(y\'=x\\sin\\beta+y\\cos\\beta\\)','Expand with the sum formulas (cos(α+β) = cos α cos β − sin α sin β etc.) and x = r cos α, y = r sin α reappear:<br>\\(x\'=x\\cos\\beta-y\\sin\\beta\\)<br>\\(y\'=x\\sin\\beta+y\\cos\\beta\\)'),()=>drone([3,1],40,'final')],
  [L('Dacă rotești în jurul unui punct B, nu al originii: <strong>scazi</strong> B, <strong>rotești</strong>, apoi <strong>aduni</strong> B înapoi. Exact asta e pivot transformation din lecția 10.','To rotate about a point B instead of the origin: <strong>subtract</strong> B, <strong>rotate</strong>, then <strong>add</strong> B back. That is exactly the pivot transformation from lesson 10.'),()=>drone([3,1],40,'pivot')]],
 gen(l){let p,b,Bc=[0,0];do{p=[R(-4,4),R(-3,3)]}while(Math.hypot(...p)<1.5);
  b=l===0?pick([90,180,270,-90]):pick([30,45,60,120,135,150,-30,-45]);if(l===2)Bc=[R(-2,2),R(-1,1)];
  const v=[p[0]-Bc[0],p[1]-Bc[1]],xr=Bc[0]+v[0]*Math.cos(b*D)-v[1]*Math.sin(b*D),yr=Bc[1]+v[0]*Math.sin(b*D)+v[1]*Math.cos(b*D);
  return{q:(l===2?`Base (pivot) <b>B = (${Bc})</b>. `:'Base at the origin. ')+`Drone at <b>P = (${p})</b> rotates by <b>β = ${b}°</b> (positive = counterclockwise). New position?`,f:[["x′",xr,0.02],["y′",yr,0.02]],
   draw(v){droneScene(Bc,p,b,v,[xr,yr])},
   fire(v){const h=Math.hypot(v[0]-xr,v[1]-yr)<0.04;return h?'Drone waypoint confirmed.':'Waypoint is '+fmt(Math.hypot(v[0]-xr,v[1]-yr))+' units off.'},
   hint:l===2?L('Întâi v = P − B, rotești v, apoi aduni B.','First v = P − B, rotate v, then add B.'):'x′ = x cos β − y sin β, y′ = x sin β + y cos β.',
   sol:(l===2?`\\(\\vec v=P-B=(${v})\\); `:'')+`\\(x'=${v[0]}\\cos${b}^\\circ-(${v[1]})\\sin${b}^\\circ${l===2?'+'+Bc[0]:''}\\approx${fmt(xr,4)}\\), \\(y'=${v[0]}\\sin${b}^\\circ+(${v[1]})\\cos${b}^\\circ${l===2?'+'+Bc[1]:''}\\approx${fmt(yr,4)}\\)`}}},
{id:'2.4',ch:2,name:'Auto-aim bugfix',tag:'atan2',lv:3,
 brief:L('<strong>Bug report:</strong> turela ratează inamicii care sunt în stânga sau în spatele tancului. În cod scria <code>θ = atan(Δy/Δx)</code>. Repară bug-ul.','<strong>Bug report:</strong> the turret misses enemies to the left of or behind the tank. The code said <code>θ = atan(Δy/Δx)</code>. Fix the bug.'),
 learn:[
  [L('Inamicul e în stânga-sus: Δx = −4, Δy = 3. Codul vechi calculează \\(\\arctan\\frac{3}{-4}\\approx-36.87^\\circ\\), deci turela trage exact în direcția opusă.','The enemy is top-left: Δx = −4, Δy = 3. The old code computes \\(\\arctan\\frac{3}{-4}\\approx-36.87^\\circ\\), so the turret fires in exactly the opposite direction.'),()=>{tank([8,5],-36.87,'YOU',1.2);enemy([4,8]);ln([8,5],edge([8,5],-36.87),C.en,2,'3 5');lb([12,3],'atan: −36.87° ✗',C.en)}],
  [L('De ce se întâmplă: arctan întoarce doar unghiuri între −90° și 90°, adică jumătatea dreaptă a cercului. Pentru Δx &lt; 0 îți trebuie unghiul din jumătatea stângă, care e la exact 180° distanță.','Why it happens: arctan only returns angles between −90° and 90°, the right half of the circle. For Δx &lt; 0 you need the angle in the left half, which is exactly 180° away.'),()=>{tank([8,5],0,'',0.1);ring([8,5],3,C.mute,'5 6');arcA([8,5],3,-90,90,C.ok);lb([11.5,5],'arctan',C.ok,0,0,'start');lb([4.2,5],L('nu ajunge aici','never gets here'),C.en,0,0,'end',13)}],
  [L('Fix-ul: dacă Δx &lt; 0, adaugi 180° (sau scazi 180°, ca să rămâi în intervalul (−180°, 180°]). Exact asta face <strong>atan2(Δy, Δx)</strong>, cu y primul! Exemplu: −36.87° + 180° = 143.13°.','The fix: if Δx &lt; 0, add 180° (or subtract 180° to stay in (−180°, 180°]). That is exactly what <strong>atan2(Δy, Δx)</strong> does, with y first! Example: −36.87° + 180° = 143.13°.'),()=>{tank([8,5],143.13,'YOU',1.2);enemy([4,8]);ln([8,5],edge([8,5],143.13),C.ok,2,'3 5');lb([4,8],'143.13° ✓',C.ok,0,-22)}],
  [L('Tabel: <strong>Q1</strong> arctan · <strong>Q2</strong> arctan + 180° · <strong>Q3</strong> arctan − 180° · <strong>Q4</strong> arctan. În radiani adaugi sau scazi π. În Unity: <code>Mathf.Atan2(dy, dx) * Mathf.Rad2Deg</code>.','Table: <strong>Q1</strong> arctan · <strong>Q2</strong> arctan + 180° · <strong>Q3</strong> arctan − 180° · <strong>Q4</strong> arctan. In radians add or subtract π. In Unity: <code>Mathf.Atan2(dy, dx) * Mathf.Rad2Deg</code>.'),()=>{tank([8,5],0,'',0.1);['Q1: atan','Q2: atan + 180°','Q3: atan − 180°','Q4: atan'].forEach((t,i)=>lb([8+3.4*Math.cos((45+90*i)*D),5+3*Math.sin((45+90*i)*D)],t,C.you,0,0,'middle',14))}]],
 gen(l){let dx,dy;const q2=()=>[-R(2,6),R(1,4)],q3=()=>[-R(2,6),-R(1,4)],q4=()=>[R(2,6),-R(1,4)];
  [dx,dy]=l===0?q2():l===1?pick([q3,q4,q2])():pick([q2,q3,q4,()=>[R(2,6),R(1,4)]])();
  const th=Math.atan2(dy,dx),T=[8,5],E=[8+dx,5+dy],rad=l===2;
  return{q:`Enemy at <b>Δx = ${dx}</b>, <b>Δy = ${dy}</b>. Correct heading θ in ${rad?'<b>radians</b>, in (−π, π]':'degrees, in (−180°, 180°]'}?`,f:[['θ ('+(rad?'rad':'degrees')+')',rad?th:th/D,rad?0.01:0.5]],mod:rad?2*Math.PI:360,
   draw(v){const a=v?(rad?v[0]/D:v[0]):Math.atan(dy/dx)/D;tank(T,a,'YOU',1.2);enemy(E);if(v)ln(T,edge(T,a),C.you,2,'3 5')},
   fire(v){const a=rad?v[0]/D:v[0];let d=((a-th/D)%360+540)%360-180;const h=Math.abs(d)<=0.5;if(h)shot(T,E,C.ok);boom(h?E:edge(T,a),h);return h?'Fix verified: turret tracks the target.':(Math.abs(Math.abs(d)-180)<1?L('Exact 180° greșit: ăsta e bug-ul original. Ce cadran e?','Exactly 180° off: that is the original bug. Which quadrant is it?'):`Off by ${fmt(Math.abs(d),1)}°.`)},
   hint:L('arctan(Δy/Δx), apoi ±180° dacă Δx < 0.','arctan(Δy/Δx), then ±180° if Δx < 0.'),
   sol:`\\(\\arctan\\frac{${dy}}{${dx}}\\approx${fmt(Math.atan(dy/dx)/D,2)}^\\circ\\)`+(dx<0?(dy>=0?' + 180°':' − 180°'):'')+` \\(=${fmt(th/D,2)}^\\circ\\)`+(rad?` \\(\\approx${fmt(th,4)}\\) rad`:'')}}}
];
/* ---- shared helpers for chapters 3-11 ---- */
function arrow(p,q,c,w=3,lab,ldx=0,ldy=-10){ln(p,q,c,w);const a=Math.atan2(q[1]-p[1],q[0]-p[0]),h=0.28;
  const l=[q[0]-h*Math.cos(a-0.45),q[1]-h*Math.sin(a-0.45)],r=[q[0]-h*Math.cos(a+0.45),q[1]-h*Math.sin(a+0.45)];
  if(Math.hypot(q[0]-p[0],q[1]-p[1])>0.05)el('polygon',{points:[q,l,r].map(P).join(' '),fill:c},LY);
  if(lab)lb([(p[0]+q[0])/2,(p[1]+q[1])/2],lab,c,ldx,ldy,'middle',14)}
function dot(p,c,r=6){el('circle',{cx:X(p[0]),cy:Y(p[1]),r,fill:c},LY)}
function axes(O,c=C.mute){ln([0.3,O[1]],[15.7,O[1]],c,1);ln([O[0],0.3],[O[0],9.7],c,1)}
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],mul=(a,k)=>[a[0]*k,a[1]*k],len=v=>Math.hypot(v[0],v[1]),dt=(a,b)=>a[0]*b[0]+a[1]*b[1];
const rot=(v,b)=>[v[0]*Math.cos(b*D)-v[1]*Math.sin(b*D),v[0]*Math.sin(b*D)+v[1]*Math.cos(b*D)];
const vt=v=>'('+v.map(x=>fmt(x,4)).join(', ')+')';
const bm=rows=>'\\begin{bmatrix}'+rows.map(r=>r.map(x=>typeof x==='number'?fmt(x,4):x).join('&')).join('\\\\')+'\\end{bmatrix}';
const okv=(v,a,t=0.04)=>v&&a.every((x,i)=>Math.abs(v[i]-x)<=t);
function ground(y=1.5){el('rect',{x:0,y:Y(y),width:640,height:y*U,fill:'#001a00'},LY);const t=el('text',{x:0,y:Y(y)+5,fill:'#33AA33','font-size':12},LY);t.textContent='=#='.repeat(60)}
function crate(p,ang=0,c='#FFB000',s=0.8){const g=el('g',{transform:'rotate('+(-ang)+' '+X(p[0])+' '+Y(p[1])+')'},LY);asc([p[0],p[1]+s/2],['+---+','|>#<|','+---+'],c,s>0.7?12:10,g);return g}
/* 3D: simple isometric projection into the 16x10 map */
const iso=(p,k=1,O=[8,4.4])=>[O[0]+(p[0]-p[1])*0.866*k,O[1]+(p[0]+p[1])*0.5*k+p[2]*k];
function axes3(k){const O=[0,0,0];[[[4,0,0],'x'],[[0,4,0],'y'],[[0,0,4],'z']].forEach(([q,n])=>{arrow(iso(O,k),iso(q,k),C.mute,1.5);lb(iso(q,k),n,C.mute,0,-6)})}
const cr3=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],len3=v=>Math.hypot(...v),sub3=(a,b)=>a.map((x,i)=>x-b[i]);
/* matrices (3x3 homogeneous, column formalism) */
const mm=(A,B)=>A.map((r,i)=>B[0].map((_,j)=>r.reduce((s,_,k)=>s+A[i][k]*B[k][j],0)));
const mT=(x,y)=>[[1,0,x],[0,1,y],[0,0,1]],mR=a=>[[Math.cos(a*D),-Math.sin(a*D),0],[Math.sin(a*D),Math.cos(a*D),0],[0,0,1]],mS=(x,y=x)=>[[x,0,0],[0,y,0],[0,0,1]];
const mp=(M,p)=>[M[0][0]*p[0]+M[0][1]*p[1]+M[0][2],M[1][0]*p[0]+M[1][1]*p[1]+M[1][2]];
function shape(M,pts,c,fill){el('polygon',{points:pts.map(q=>P(mp(M,q))).join(' '),fill:fill||'none',stroke:c,'stroke-width':2.5,'stroke-linejoin':'round'},LY)}
const SHIP=[[-0.6,-0.4],[0.8,0],[-0.6,0.4],[-0.3,0]];

/* ---- chapter 3: functions ---- */
function sPlot(F,tmax,col,w=3,dash){const kx=14/tmax,pts=[];for(let i=0;i<=200;i++){const t=tmax*i/200;pts.push([X(1+t*kx),Y(1.5+F(t))])}
  el('polyline',Object.assign({points:pts.join(' '),fill:'none',stroke:col,'stroke-width':w,'stroke-linejoin':'round'},dash?{'stroke-dasharray':dash}:{}),LY);return kx}
function sAxes(tmax,lab){ln([1,1.5],[15.4,1.5],C.mute,1.5);ln([1,1.5],[1,9.7],C.mute,1.5);lb([15.4,1.5],'t',C.mute,0,-6,'end',13);lb([1,9.6],'y',C.mute,10,4,'start',13);
  const kx=14/tmax;for(let t=1;t<tmax;t++){if(t*kx<0.5&&t%2)continue;ln([1+t*kx,1.4],[1+t*kx,1.6],C.mute,1)}for(let y=1;y<=8;y++)ln([0.9,1.5+y],[1.1,1.5+y],C.mute,1)}
function plat(F,t,kx,col=C.ally){const p=[1+t*kx,1.5+F(t)];asc(p,['[=====]'],col,14);return p}
TK.push(
{id:'3.1',ch:3,name:'Hover platform',tag:'r·sin(ωx+θ)+c',lv:3,
 brief:L('Level designerul vrea o platformă care plutește în sus și în jos. Mișcarea ei e o funcție sinus, iar tu trebuie să-i dai cei 4 coeficienți: <strong>r, ω, θ, c</strong>.','The level designer wants a platform that floats up and down. Its motion is a sine function, and you have to give it the 4 coefficients: <strong>r, ω, θ, c</strong>.'),
 learn:[
  [L('Înălțimea platformei în timp: \\(y(t)=r\\sin(\\omega t+\\theta)+c\\). Graficul e un sinus întins și mutat. Fiecare coeficient controlează un singur lucru.','The platform height over time: \\(y(t)=r\\sin(\\omega t+\\theta)+c\\). The graph is a stretched and shifted sine. Each coefficient controls exactly one thing.'),()=>{const F=t=>2*Math.sin(1.2*t)+4;sAxes(10.5);const kx=sPlot(F,10.5,C.en);plat(F,1.3,kx)}],
  [L('<strong>c</strong> = linia de mijloc (intercept), <strong>r</strong> = amplitudinea, adică jumătate din distanța max–min. Din max și min: \\(c=\\frac{max+min}{2}\\), \\(r=\\frac{max-min}{2}\\).','<strong>c</strong> = the midline (intercept), <strong>r</strong> = the amplitude, half the max–min distance. From max and min: \\(c=\\frac{max+min}{2}\\), \\(r=\\frac{max-min}{2}\\).'),()=>{const F=t=>2*Math.sin(1.2*t)+4;sAxes(10.5);sPlot(F,10.5,C.en);ln([1,7.5],[15.4,7.5],C.mute,1,'5 5');ln([1,3.5],[15.4,3.5],C.mute,1,'5 5');ln([1,5.5],[15.4,5.5],C.you,2,'8 5');lb([15.3,7.5],'max = 6',C.mute,0,-6,'end',13);lb([15.3,3.5],'min = 2',C.mute,0,16,'end',13);lb([15.3,5.5],'c = 4',C.you,0,-6,'end',13);arrow([3.2,5.5],[3.2,7.5],C.ally,2,'r = 2',-28,6)}],
  [L('<strong>ω</strong> (pulsation) dă viteza: o oscilație completă durează perioada \\(T=\\frac{2\\pi}{\\omega}\\), deci \\(\\omega=\\frac{2\\pi}{T}\\). Exemplu: T = 4 s dă ω = π/2 ≈ 1.5708.','<strong>ω</strong> (pulsation) sets the speed: one full oscillation lasts the period \\(T=\\frac{2\\pi}{\\omega}\\), so \\(\\omega=\\frac{2\\pi}{T}\\). Example: T = 4 s gives ω = π/2 ≈ 1.5708.'),()=>{const w=Math.PI/2,F=t=>2*Math.sin(w*t)+4;sAxes(10);const kx=sPlot(F,10,C.en);arrow([1+1*kx,8],[1+5*kx,8],C.you,2,'T = 4 s',0,-8);arrow([1+5*kx,8],[1+1*kx,8],C.you,2)}],
  [L('<strong>θ</strong> (phase) mută graficul stânga–dreapta. Rețeta de la mock exam: găsești un punct \\(t_0\\) unde graficul taie linia de mijloc <strong>urcând</strong>. Acolo \\(\\omega t_0+\\theta=0\\), deci \\(\\theta=-\\omega\\,t_0\\).','<strong>θ</strong> (phase) shifts the graph left–right. The mock-exam recipe: find a point \\(t_0\\) where the graph crosses the midline <strong>going up</strong>. There \\(\\omega t_0+\\theta=0\\), so \\(\\theta=-\\omega\\,t_0\\).'),()=>{const w=Math.PI/2,F=t=>2*Math.sin(w*(t-1.5))+4;sAxes(10);const kx=sPlot(F,10,C.en);ln([1,5.5],[15.4,5.5],C.you,1,'8 5');dot([1+1.5*kx,5.5],C.you,7);lb([1+1.5*kx,5.5],'t₀ = 1.5',C.you,0,24);lb([9,9.2],'θ = −(π/2)(1.5) ≈ −2.3562',C.ok)}]],
 gen(l){const c=R(3,5),r=pick([1,1.5,2,2.5]),T=pick([2,3,4,5,6]),w=2*Math.PI/T,t0=l===2?pick([0.5,1,1.5,2]):0,th=-w*t0,F=t=>r*Math.sin(w*t+th)+c,tmax=2*T,tq=R(1,Math.max(2,2*T-1))+pick([0,0.5]);
  const mx=c+r,mn=c-r;
  const q=l===0?`The platform swings between height <b>${mn}</b> and <b>${mx}</b>. Find the amplitude r and the midline c.`:l===1?`<b>r = ${r}</b>, <b>c = ${c}</b>, <b>θ = 0</b>, and one full swing takes <b>T = ${T} s</b>. Find ω, and the height y at <b>t = ${tq} s</b>.`:`Retrieve the sine: max <b>${mx}</b>, min <b>${mn}</b>, period <b>T = ${T} s</b>, and the platform crosses its midline going up at <b>t₀ = ${t0} s</b>. Find r, ω, θ, c (θ in radians).`;
  const f=l===0?[['r',r,0.01],['c',c,0.01]]:l===1?[['ω (rad/s)',w,0.005],['y('+tq+')',F(tq),0.02]]:[['r',r,0.01],['ω',w,0.005],['θ (rad)',th,0.01],['c',c,0.01]];
  return{q,f,mod:0,
   draw(v){sAxes(tmax);const kx=sPlot(F,tmax,C.en,3);if(l!==1){ln([1,1.5+mx],[15.4,1.5+mx],C.mute,1,'5 5');ln([1,1.5+mn],[15.4,1.5+mn],C.mute,1,'5 5')}
     if(l===2)dot([1+t0*kx,1.5+c],C.you,6);
     if(v){let G;if(l===0)G=t=>v[0]*Math.sin(w*t)+v[1];else if(l===1)G=t=>r*Math.sin(v[0]*t)+c;else G=t=>v[0]*Math.sin(v[1]*t+v[2])+v[3];
       if(G(1)===G(1))sPlot(G,tmax,C.you,2,'6 5');if(l===1){dot([1+tq*kx,1.5+v[1]],C.you,7)}}
     plat(F,l===1?tq:0,kx)},
   fire(v){const ok=f.every((x,i)=>Math.abs(v[i]-x[1])<=x[2]);return ok?'Platform tuned: the curves match.':'Your curve (gold, dashed) does not match the platform track.'},
   hint:l===0?'r = (max − min)/2, c = (max + min)/2.':l===1?'ω = 2π/T, then y = r·sin(ω·t) + c (radians!).':'θ = −ω·t₀.',
   sol:l===0?`\\(r=\\frac{${mx}-${mn}}{2}=${r},\\;c=\\frac{${mx}+${mn}}{2}=${c}\\)`:l===1?`\\(\\omega=\\frac{2\\pi}{${T}}\\approx${fmt(w,4)},\\;y=${r}\\sin(${fmt(w,4)}\\cdot${tq})+${c}\\approx${fmt(F(tq),4)}\\)`:`\\(r=${r},\\;c=${c},\\;\\omega=\\frac{2\\pi}{${T}}\\approx${fmt(w,4)},\\;\\theta=-\\omega t_0\\approx${fmt(th,4)}\\)`}}},
{id:'3.2',ch:3,name:'Jump timing',tag:'arcsin',lv:2,
 brief:L('Jucătorul poate sări pe platformă doar când ea ajunge exact la înălțimea h a pervazului. Jocul trebuie să calculeze <strong>primul moment</strong> când se întâmplă asta.','The player can only jump onto the platform when it is exactly at the height h of the ledge. The game has to compute the <strong>first moment</strong> that happens.'),
 learn:[
  [L('Vrei \\(r\\sin(\\omega t+\\theta)+c=h\\). Izolezi sinusul: \\(\\sin(\\omega t+\\theta)=\\frac{h-c}{r}\\). Dacă fracția e în afara [−1, 1], platforma nu ajunge niciodată acolo.','You want \\(r\\sin(\\omega t+\\theta)+c=h\\). Isolate the sine: \\(\\sin(\\omega t+\\theta)=\\frac{h-c}{r}\\). If that fraction is outside [−1, 1], the platform never gets there.'),()=>{const F=t=>2*Math.sin(t)+4;sAxes(12);const kx=sPlot(F,12,C.en);ln([1,6.5],[15.4,6.5],C.you,2,'6 5');lb([15.3,6.5],'h = 5',C.you,0,-6,'end',13)}],
  [L('arcsin îți dă un singur unghi, în [−π/2, π/2]: \\(u_1=\\arcsin k\\). Dar sinusul ia aceeași valoare și la \\(u_2=\\pi-u_1\\), apoi totul se repetă din 2π în 2π.','arcsin gives you a single angle, in [−π/2, π/2]: \\(u_1=\\arcsin k\\). But the sine takes the same value at \\(u_2=\\pi-u_1\\), and everything repeats every 2π.'),()=>{const F=t=>2*Math.sin(t)+4;sAxes(12);const kx=sPlot(F,12,C.en);ln([1,6.5],[15.4,6.5],C.you,2,'6 5');[Math.PI/6,5*Math.PI/6,Math.PI/6+2*Math.PI,5*Math.PI/6+2*Math.PI].forEach((u,i)=>{dot([1+u*kx,6.5],i?C.mute:C.ok,7)});lb([1+Math.PI/6*kx,6.5],'u₁',C.ok,0,-14);lb([1+5*Math.PI/6*kx,6.5],'π − u₁',C.mute,0,-14)}],
  [L('Din \\(\\omega t+\\theta=u\\) scoți \\(t=\\frac{u-\\theta}{\\omega}\\). Încerci \\(u_1\\), \\(u_2\\), plus multipli de 2π, și păstrezi cel mai mic t pozitiv.','From \\(\\omega t+\\theta=u\\) you get \\(t=\\frac{u-\\theta}{\\omega}\\). Try \\(u_1\\), \\(u_2\\), plus multiples of 2π, and keep the smallest positive t.'),()=>{const F=t=>2*Math.sin(t-1)+4;sAxes(12);const kx=sPlot(F,12,C.en);ln([1,6.5],[15.4,6.5],C.you,2,'6 5');dot([1+(Math.PI/6+1)*kx,6.5],C.ok,8);lb([1+(Math.PI/6+1)*kx,6.5],L('primul t > 0','first t > 0'),C.ok,0,-16)}]],
 gen(l){const c=R(3,5),r=pick([1.5,2,2.5]),T=pick([3,4,5,6]),w=2*Math.PI/T,th=l===0?0:pick([-1.2,-0.8,0.6,1,1.5,2.2]),F=t=>r*Math.sin(w*t+th)+c;
  let h;do{h=c+pick([-1,-0.5,0.5,1,1.5,2])*(l===0?1:pick([1,-1]))}while(Math.abs(h-c)>=r||(l===0&&h<=c));
  const k=(h-c)/r,u1=Math.asin(k),cand=[];for(let n=-2;n<4;n++)[u1,Math.PI-u1].forEach(u=>{const t=(u+2*Math.PI*n-th)/w;if(t>1e-6)cand.push(t)});const t1=Math.min(...cand),tmax=2*T;
  return{q:`Platform: <b>y(t) = ${r}·sin(${fmt(w,4)}·t ${th<0?'− '+(-th):'+ '+th}) + ${c}</b> (radians). The ledge is at <b>h = ${h}</b>. First time t &gt; 0 the platform is at the ledge?`,f:[['t (s)',t1,0.01]],
   draw(v){sAxes(tmax);const kx=sPlot(F,tmax,C.en);ln([1,1.5+h],[15.4,1.5+h],C.you,2,'6 5');el('rect',{x:X(14.2),y:Y(1.5+h),width:X(1.2),height:Y(1.5)-Y(1.5+h),fill:'#1a3300'},LY);
     const tt=v?v[0]:0;if(v&&tt>=0&&tt<=tmax){const p=plat(F,tt,kx,Math.abs(tt-t1)<0.01?C.ok:C.ally);ln([p[0],1.5],[p[0],p[1]],C.mute,1,'3 4')}else plat(F,0,kx)},
   fire(v){const ok=Math.abs(v[0]-t1)<=0.01;if(ok)return 'Jump lands: the platform is right at the ledge.';return Math.abs(F(v[0])-h)<0.03?'The height is right, but that is not the FIRST time. Look for a smaller t > 0.':'At t = '+fmt(v[0])+' the platform is at y = '+fmt(F(v[0]))+', not '+h+'.'},
   hint:L('u₁ = arcsin((h − c)/r), u₂ = π − u₁; t = (u − θ)/ω; adaugă 2π la u dacă t iese negativ.','u₁ = arcsin((h − c)/r), u₂ = π − u₁; t = (u − θ)/ω; add 2π to u if t comes out negative.'),
   sol:`\\(k=\\frac{${h}-${c}}{${r}}=${fmt(k,4)},\\;u_1=\\arcsin k\\approx${fmt(u1,4)},\\;u_2=\\pi-u_1\\approx${fmt(Math.PI-u1,4)}\\). \\(t=\\frac{u-\\theta}{\\omega}\\), smallest positive: \\(t\\approx${fmt(t1,4)}\\) s`}}}
);

/* ---- chapter 4: vectors ---- */
function missile(p,a,c=C.you){const[x,y]=P(p);const t=el('text',{x,y:y+5,fill:c,'font-size':15,'text-anchor':'middle',transform:'rotate('+(-a)+' '+x+' '+y+')'},LY);t.textContent='=>>'}
TK.push(
{id:'4.1',ch:4,name:'Waypoints',tag:'Vector sum',lv:3,
 brief:L('Scouterul primește ordine ca <strong>deplasări</strong> (vectori), nu ca poziții. Tu calculezi unde ajunge la final, ca să pui marker-ul pe hartă.','The scout gets its orders as <strong>displacements</strong> (vectors), not positions. You compute where it ends up, so the marker goes in the right place.'),
 learn:[
  [L('Un vector = o săgeată: are <strong>direcție</strong> și <strong>lungime</strong>, dar nu are un loc fix. \\(\\vec a=(3,2)\\) înseamnă „3 la dreapta, 2 în sus”, oriunde ai porni.','A vector = an arrow: it has a <strong>direction</strong> and a <strong>length</strong>, but no fixed place. \\(\\vec a=(3,2)\\) means “3 right, 2 up”, wherever you start.'),()=>{[[2,3],[6,6],[10,2.5]].forEach(p=>arrow(p,add(p,[3,2]),C.ally,3));lb([12,8.5],'a = (3, 2)',C.ally)}],
  [L('Adunarea = <strong>cap la coadă</strong>: pui \\(\\vec b\\) unde se termină \\(\\vec a\\). Pe componente: \\(\\vec a+\\vec b=(a_x+b_x,\\;a_y+b_y)\\).','Addition = <strong>head to tail</strong>: put \\(\\vec b\\) where \\(\\vec a\\) ends. In components: \\(\\vec a+\\vec b=(a_x+b_x,\\;a_y+b_y)\\).'),()=>{const S=[3,3];tank(S,0,'',0.2);arrow(S,[8,5],C.ally,3,'a = (5, 2)',0,-12);arrow([8,5],[10,8.5],C.en,3,'b = (2, 3.5)',50,0);arrow(S,[10,8.5],C.you,2.5,'a + b = (7, 5.5)',-70,-10)}],
  [L('Poziția finală = start + suma deplasărilor: \\(E=S+\\vec a+\\vec b+\\dots\\) Distanța în linie dreaptă e lungimea sumei: \\(\\|\\vec v\\|=\\sqrt{v_x^2+v_y^2}\\).','Final position = start + the sum of the displacements: \\(E=S+\\vec a+\\vec b+\\dots\\) The straight-line distance is the length of the sum: \\(\\|\\vec v\\|=\\sqrt{v_x^2+v_y^2}\\).'),()=>{const S=[3,3];tank(S,0,'',0.2);arrow(S,[8,5],C.ally,2);arrow([8,5],[10,8.5],C.en,2);marker([10,8.5]);ln(S,[10,8.5],C.you,2,'5 5');lb([6.1,6.6],'√(7² + 5.5²) ≈ 8.90',C.you,0,0,'end',14)}],
  [L('Înmulțirea cu un scalar k <strong>scalează</strong> săgeata: \\(k\\vec a=(k a_x,\\;k a_y)\\). Cu k negativ, săgeata se întoarce. Exemplu: \\(2\\vec a-\\vec b=2(5,2)-(2,3.5)=(8,0.5)\\).','Multiplying by a scalar k <strong>scales</strong> the arrow: \\(k\\vec a=(k a_x,\\;k a_y)\\). A negative k flips it. Example: \\(2\\vec a-\\vec b=2(5,2)-(2,3.5)=(8,0.5)\\).'),()=>{arrow([2,4],[7,6],C.ally,3,'a',0,-10);arrow([2,4],[12,8],C.ally,2,'2a',0,-12);arrow([12,8],[10,4.5],C.en,2,'−b',22,0);arrow([2,4],[10,4.5],C.you,2.5,'2a − b',0,22)}]],
 gen(l){const S=[R(2,4),R(2,4)],mk=()=>[R(-3,5),R(-2,4)];let a,b,c,k1=1,k2=1,E;
  do{a=mk();b=mk();c=mk();if(l===2){k1=pick([2,3,-1]);k2=pick([-1,-2,2])}E=l===0?add(add(S,a),b):l===1?add(add(add(S,a),b),c):add(add(S,mul(a,k1)),mul(b,k2))}while(E[0]<1||E[0]>15||E[1]<2||E[1]>9.5||(a[0]===0&&a[1]===0));
  const tot=sub(E,S),dd=len(tot),kt=k=>k===1?'':k===-1?'−':k;
  return{q:l===0?`Scout at <b>S = (${S})</b> moves <b>a = (${a})</b>, then <b>b = (${b})</b>. Final position?`:l===1?`Scout at <b>S = (${S})</b>: moves <b>a = (${a})</b>, <b>b = (${b})</b>, <b>c = (${c})</b>. Final position, and the straight-line distance from S?`:`Scout at <b>S = (${S})</b>, <b>a = (${a})</b>, <b>b = (${b})</b>. The order is <b>${kt(k1)}a ${k2<0?'− '+kt(-k2):'+ '+kt(k2)}b</b>. Final position?`,
   f:l===1?[['x',E[0],0.01],['y',E[1],0.01],['distance',dd,0.02]]:[['x',E[0],0.01],['y',E[1],0.01]],
   draw(v){tank(S,0,'S',0.2);let p=S;(l===2?[mul(a,k1),mul(b,k2)]:l===1?[a,b,c]:[a,b]).forEach((d,i)=>{const q=add(p,d);arrow(p,q,[C.ally,C.en,'#b9a4e8'][i],2.5);p=q});if(v)marker([v[0],v[1]],okv(v,E,0.02)?C.ok:C.you)},
   fire(v){const h=okv(v,E,0.011);if(h)boom(E,true);return h?(l===1&&Math.abs(v[2]-dd)>0.02?'Position right, distance off: use √(x² + y²) of the total displacement.':'Marker placed on the scout.'):'Marker is '+fmt(Math.hypot(v[0]-E[0],v[1]-E[1]))+' units away from the scout.'},
   hint:l===2?L('Întâi scalezi fiecare vector, apoi aduni pe componente.','Scale each vector first, then add component by component.'):L('Aduni x-urile între ele și y-urile între ele, apoi adaugi S.','Add the x’s together and the y’s together, then add S.'),
   sol:`\\(E=(${fmt(E[0],4)},\\;${fmt(E[1],4)})\\)`+(l===1?`, total \\(=(${tot})\\), \\(\\|\\cdot\\|=\\sqrt{${tot[0]}^2+${tot[1]}^2}\\approx${fmt(dd,4)}\\)`:'')}}},
{id:'4.2',ch:4,name:'Homing missile',tag:'Unit vector × speed',lv:3,
 brief:L('Racheta trebuie să zboare spre țintă cu o viteză fixă, oricât de departe ar fi ținta. Rețeta din orice motor de joc: <strong>direcție normalizată × viteză</strong>.','The missile has to fly towards the target at a fixed speed, however far away the target is. The recipe from every game engine: <strong>normalized direction × speed</strong>.'),
 learn:[
  [L('Direcția spre țintă: \\(\\vec d=T-M\\) (ținta minus rachetă). Lungimea lui \\(\\vec d\\) e distanța, care diferă de la o țintă la alta.','The direction to the target: \\(\\vec d=T-M\\) (target minus missile). The length of \\(\\vec d\\) is the distance, which changes from target to target.'),()=>{missile([3,3],36.87);enemy([11,9]);arrow([3,3],[11,9],C.mute,2,'d = T − M = (8, 6)',-20,-14)}],
  [L('<strong>Normalizare</strong>: împarți la lungime și obții un vector de lungime 1, cu aceeași direcție: \\(\\hat d=\\frac{\\vec d}{\\|\\vec d\\|}\\). Exemplu: (8, 6)/10 = (0.8, 0.6).','<strong>Normalizing</strong>: divide by the length to get a vector of length 1 with the same direction: \\(\\hat d=\\frac{\\vec d}{\\|\\vec d\\|}\\). Example: (8, 6)/10 = (0.8, 0.6).'),()=>{missile([3,3],36.87);enemy([11,9]);ln([3,3],[11,9],C.mute,1,'4 5');arrow([3,3],[3+1.6,3+1.2],C.you,3,'d̂ = (0.8, 0.6)',-10,-16);lb([7,2.2],'‖d̂‖ = 1',C.you,0,0,'middle',13)}],
  [L('Viteza: \\(\\vec v=s\\,\\hat d\\), unde s e speed-ul. După t secunde: \\(M(t)=M+\\vec v\\,t\\). Exemplu: s = 4 dă v = (3.2, 2.4), iar după 1.5 s racheta e la M + (4.8, 3.6).','The velocity: \\(\\vec v=s\\,\\hat d\\), where s is the speed. After t seconds: \\(M(t)=M+\\vec v\\,t\\). Example: s = 4 gives v = (3.2, 2.4), and after 1.5 s the missile is at M + (4.8, 3.6).'),()=>{ln([3,3],[11,9],C.mute,1,'4 5');arrow([3,3],[6.2,5.4],C.ally,3,'v = 4·d̂',-30,-6);missile([7.8,6.6],36.87);enemy([11,9]);lb([7.8,6.6],'t = 1.5 s',C.you,14,18,'start',13)}]],
 gen(l){let M,T;do{M=[R(1,6),R(2,5)];T=[R(7,15),R(2,9)]}while(len(sub(T,M))<4);const d=sub(T,M),n=mul(d,1/len(d)),s=R(2,6),v=mul(n,s),t=pick([0.5,1,1.5,2]),Mt=add(M,mul(v,t)),a=Math.atan2(d[1],d[0])/D;
  return{q:l===0?`Missile at <b>M = (${M})</b>, target at <b>T = (${T})</b>. The unit direction vector d̂?`:l===1?`Missile at <b>M = (${M})</b>, target at <b>T = (${T})</b>, speed <b>s = ${s}</b> units/s. Velocity vector v?`:`Missile at <b>M = (${M})</b>, target <b>T = (${T})</b>, speed <b>s = ${s}</b>. Where is the missile after <b>t = ${t} s</b>?`,
   f:l===0?[['d̂x',n[0],0.005],['d̂y',n[1],0.005]]:l===1?[['vx',v[0],0.01],['vy',v[1],0.01]]:[['x',Mt[0],0.02],['y',Mt[1],0.02]],
   draw(w){enemy(T);ln(M,T,C.mute,1,'4 5');if(!w){missile(M,a);return}
     if(l===2){missile([w[0],w[1]],a,okv(w,Mt,0.03)?C.ok:C.you);return}
     const k=l===0?1.6:0.6,q=add(M,mul([w[0],w[1]],k));arrow(M,q,okv(w,l===0?n:v,0.012)?C.ok:C.you,3);missile(M,Math.atan2(w[1],w[0])/D)},
   fire(w){const tgt=l===0?n:l===1?v:Mt,h=okv(w,tgt,l===0?0.006:0.021);if(h&&l<2)shot(M,T,C.ok);if(h)boom(l===2?Mt:T,true);
     if(h)return l===0?'Unit vector checks out: length 1, pointing at the target.':'Lock-on confirmed.';const L1=len([w[0],w[1]]);return l===0&&Math.abs(L1-1)>0.01?'That vector has length '+fmt(L1,3)+', not 1. Divide by ‖d‖.':'Off course.'},
   hint:l===0?'d̂ = (T − M) / ‖T − M‖.':l===1?'v = s · d̂.':'M + v·t.',
   sol:`\\(\\vec d=(${d}),\\;\\|\\vec d\\|\\approx${fmt(len(d),4)},\\;\\hat d\\approx${vt(n)}\\)`+(l>0?`, \\(\\vec v=${s}\\hat d\\approx${vt(v)}\\)`:'')+(l===2?`, \\(M+\\vec v\\cdot${t}\\approx${vt(Mt)}\\)`:'')}}},
{id:'4.3',ch:4,name:'Smooth camera',tag:'Lerp',lv:2,
 brief:L('Camera trebuie să alunece lin de la A la B. Formula e cea mai folosită linie din gamedev: <strong>Lerp</strong>, interpolarea liniară.','The camera has to slide smoothly from A to B. The formula is the most used line in gamedev: <strong>Lerp</strong>, linear interpolation.'),
 learn:[
  [L('\\(\\text{Lerp}(A,B,t)=A+t\\,(B-A)\\). La t = 0 ești în A, la t = 1 în B, la t = 0.5 la mijloc. Pornești din A și mergi fracțiunea t din drumul \\(B-A\\).','\\(\\text{Lerp}(A,B,t)=A+t\\,(B-A)\\). At t = 0 you are at A, at t = 1 at B, at t = 0.5 halfway. Start at A and travel the fraction t of the trip \\(B-A\\).'),()=>{const A=[2,3],B=[14,8];ln(A,B,C.mute,2,'4 5');[0,0.25,0.5,0.75,1].forEach(t=>{const p=add(A,mul(sub(B,A),t));dot(p,t%1?C.you:C.ally,7);lb(p,'t = '+t,C.ink,0,-14,'middle',12)})}],
  [L('Invers: dacă știi punctul și vrei t, împarți. Pe axa x: \\(t=\\frac{P_x-A_x}{B_x-A_x}\\). Ca să mergi o distanță fixă d spre B: \\(t=\\frac{d}{\\|B-A\\|}\\).','The other way round: if you know the point and want t, divide. On the x-axis: \\(t=\\frac{P_x-A_x}{B_x-A_x}\\). To move a fixed distance d towards B: \\(t=\\frac{d}{\\|B-A\\|}\\).'),()=>{const A=[2,3],B=[14,8];ln(A,B,C.mute,2,'4 5');dot(A,C.ally);dot(B,C.ally);const p=add(A,mul(sub(B,A),5/13));arrow(A,p,C.you,3,'d = 5',0,-12);lb([9,2.4],'‖B − A‖ = 13  →  t = 5/13',C.you)}]],
 gen(l){let A,B;do{A=[R(1,6),R(2,8)];B=[R(9,15),R(2,9)]}while(len(sub(B,A))<5);const t=pick([0.2,0.25,0.3,0.4,0.6,0.75,0.8]),dd=R(2,Math.floor(len(sub(B,A)))-1),P1=add(A,mul(sub(B,A),l===0?t:dd/len(sub(B,A))));
  return{q:l===0?`Camera from <b>A = (${A})</b> to <b>B = (${B})</b>. Position at <b>t = ${t}</b>?`:`Camera from <b>A = (${A})</b> towards <b>B = (${B})</b>. Where is it after moving exactly <b>${dd} units</b>?`,f:[['x',P1[0],0.02],['y',P1[1],0.02]],
   draw(v){ln(A,B,C.mute,2,'4 5');dot(A,C.ally,7);dot(B,C.ally,7);lb(A,'A',C.ally,0,-14);lb(B,'B',C.ally,0,-14);if(v){const ok=okv(v,P1,0.03);el('rect',{x:X(v[0])-16,y:Y(v[1])-11,width:32,height:22,rx:4,fill:'none',stroke:ok?C.ok:C.you,'stroke-width':3},LY)}},
   fire(v){return okv(v,P1,0.021)?'Camera frame lands on the path.':'Frame is '+fmt(Math.hypot(v[0]-P1[0],v[1]-P1[1]))+' units off.'},
   hint:l===0?'A + t·(B − A).':'t = d / ‖B − A‖, then A + t·(B − A).',
   sol:(l===1?`\\(t=\\frac{${dd}}{${fmt(len(sub(B,A)),4)}}\\), `:'')+`\\(A+t(B-A)\\approx${vt(P1)}\\)`}}}
);

/* ---- chapter 5: kinematics (side view) ---- */
const G9=9.81;
function arty(v0,a,h0,k,col=C.en,w=2.5,dash){const vx=v0*Math.cos(a*D),vy=v0*Math.sin(a*D),tf=(vy+Math.sqrt(vy*vy+2*G9*h0))/G9,pts=[];
  for(let i=0;i<=120;i++){const t=tf*i/120;pts.push(P([1+vx*t*k,1.5+(h0+vy*t-G9*t*t/2)*k]))}
  el('polyline',Object.assign({points:pts.join(' '),fill:'none',stroke:col,'stroke-width':w},dash?{'stroke-dasharray':dash}:{}),LY)}
function cannon(p,a){const g=el('g',{},LY);abar(p,a,0.35,0.95,'#FFFFFF',g);asc(p,['(O)','/_\\'],C.ally,13,g,0,8)}
function scaleBar(k,m){ln([12.5,9.3],[12.5+m*k,9.3],C.mute,2);lb([12.5+m*k/2,9.3],m+' m',C.mute,0,-6,'middle',12)}
TK.push(
{id:'5.1',ch:5,name:'Artillery',tag:'Projectile motion',lv:3,
 brief:L('Mortierul trage în arc peste ziduri. AI-ul inamic trebuie să știe <strong>cât de sus</strong> urcă obuzul, <strong>când</strong> ajunge în vârf și <strong>unde</strong> cade.','The mortar fires in an arc over walls. The enemy AI needs to know <strong>how high</strong> the shell climbs, <strong>when</strong> it peaks and <strong>where</strong> it lands.'),
 learn:[
  [L('Descompui viteza de lansare ca orice vector: \\(v_{0x}=v_0\\cos\\alpha\\) și \\(v_{0y}=v_0\\sin\\alpha\\). Cele două direcții sunt <strong>independente</strong>: au în comun doar timpul t.','Split the launch velocity like any vector: \\(v_{0x}=v_0\\cos\\alpha\\) and \\(v_{0y}=v_0\\sin\\alpha\\). The two directions are <strong>independent</strong>: they only share the time t.'),()=>{ground();cannon([1.5,1.8],55);arrow([1.5,1.8],[1.5+4*Math.cos(55*D),1.8+4*Math.sin(55*D)],C.you,3,'v₀',-12,0);arrow([1.5,1.8],[1.5+4*Math.cos(55*D),1.8],C.ally,3,'v₀ cos α',0,22);arrow([1.5+4*Math.cos(55*D),1.8],[1.5+4*Math.cos(55*D),1.8+4*Math.sin(55*D)],C.en,3,'v₀ sin α',50,0)}],
  [L('Pe orizontală nu e accelerație: \\(x(t)=v_{0x}\\,t\\). Pe verticală trage gravitația: \\(y(t)=v_{0y}\\,t-\\tfrac12 g t^2\\), cu g = 9.81 m/s².','Horizontally there is no acceleration: \\(x(t)=v_{0x}\\,t\\). Vertically gravity pulls: \\(y(t)=v_{0y}\\,t-\\tfrac12 g t^2\\), with g = 9.81 m/s².'),()=>{ground();const k=0.16;arty(25,55,0,k);cannon([1,1.5],55);const vx=25*Math.cos(55*D),vy=25*Math.sin(55*D);[0.8,1.6,2.4,3.2].forEach(t=>dot([1+vx*t*k,1.5+(vy*t-G9*t*t/2)*k],C.you,5))}],
  [L('În vârf viteza verticală e 0: \\(v_{0y}-g\\,t_{top}=0\\), deci \\(t_{top}=\\frac{v_{0y}}{g}\\) și \\(y_{max}=\\frac{v_{0y}^2}{2g}\\). Pe teren plat, obuzul cade după \\(2t_{top}\\), deci range = \\(v_{0x}\\cdot2t_{top}\\).','At the top the vertical velocity is 0: \\(v_{0y}-g\\,t_{top}=0\\), so \\(t_{top}=\\frac{v_{0y}}{g}\\) and \\(y_{max}=\\frac{v_{0y}^2}{2g}\\). On flat ground the shell lands after \\(2t_{top}\\), so range = \\(v_{0x}\\cdot2t_{top}\\).'),()=>{ground();const k=0.16,vx=25*Math.cos(55*D),vy=25*Math.sin(55*D),tt=vy/G9,ym=vy*vy/2/G9;arty(25,55,0,k);cannon([1,1.5],55);const Tp=[1+vx*tt*k,1.5+ym*k];dot(Tp,C.you,7);ln(Tp,[Tp[0],1.5],C.you,1.5,'4 4');lb(Tp,'y_max',C.you,0,-12);arrow([1,1.1],[1+vx*2*tt*k,1.1],C.ally,2,'range',0,16)}],
  [L('Înălțimea la o distanță x dată: afli întâi timpul, \\(t=\\frac{x}{v_{0x}}\\), apoi îl pui în \\(y(t)\\). Așa verifici dacă obuzul trece peste un zid.','The height at a given distance x: first find the time, \\(t=\\frac{x}{v_{0x}}\\), then plug it into \\(y(t)\\). That is how you check whether the shell clears a wall.'),()=>{ground();const k=0.16,vx=25*Math.cos(55*D),vy=25*Math.sin(55*D);arty(25,55,0,k);cannon([1,1.5],55);const x=40,t=x/vx,y=vy*t-G9*t*t/2;el('rect',{x:X(1+x*k)-6,y:Y(1.5+12*k),width:12,height:12*k*U,fill:'#556B2F'},LY);dot([1+x*k,1.5+y*k],C.ok,7);lb([1+x*k,1.5+y*k],'y(40) ≈ '+fmt(y,1)+' m',C.ok,10,-10,'start',13)}]],
 gen(l){const v0=R(15,40),a=R(25,70),vx=v0*Math.cos(a*D),vy=v0*Math.sin(a*D),tt=vy/G9,ym=vy*vy/2/G9,rg=vx*2*tt,xw=Math.round(rg*pick([0.25,0.35,0.6,0.7])),tw=xw/vx,yw=vy*tw-G9*tw*tw/2,k=Math.min(13.5/rg,7/ym);
  return{q:`Mortar: <b>v₀ = ${v0} m/s</b> at <b>α = ${a}°</b>, flat ground, g = 9.81. `+(l===0?'Time to the top, and the maximum height?':l===1?'Where does the shell land (range)?':`A wall stands at <b>x = ${xw} m</b>. Height of the shell when it passes the wall?`),
   f:l===0?[['t_top (s)',tt,0.01],['y_max (m)',ym,0.05]]:l===1?[['range (m)',rg,0.1]]:[['y (m)',yw,0.05]],
   draw(v){ground();scaleBar(k,10);arty(v0,a,0,k,'rgba(232,147,127,0.35)',2,'5 5');cannon([1,1.5],a);if(l===2)el('rect',{x:X(1+xw*k)-6,y:Y(1.5+Math.max(yw-1,1)*k),width:12,height:Math.max(yw-1,1)*k*U,fill:'#556B2F'},LY);
     if(!v)return;if(l===0){const p=[1+vx*v[0]*k,1.5+v[1]*k];marker(p,Math.abs(v[0]-tt)<0.011&&Math.abs(v[1]-ym)<0.051?C.ok:C.you)}else if(l===1)marker([1+v[0]*k,1.5],Math.abs(v[0]-rg)<0.11?C.ok:C.you);else marker([1+xw*k,1.5+v[0]*k],Math.abs(v[0]-yw)<0.051?C.ok:C.you)},
   fire(v){const ok=l===0?Math.abs(v[0]-tt)<=0.01&&Math.abs(v[1]-ym)<=0.05:l===1?Math.abs(v[0]-rg)<=0.1:Math.abs(v[0]-yw)<=0.05;arty(v0,a,0,k,ok?C.ok:C.en,3);return ok?'AI prediction matches the real arc.':'The real arc (solid) does not pass through your marker.'},
   hint:l===0?'t_top = v₀ sin α / g, y_max = (v₀ sin α)² / (2g).':l===1?'range = v₀ cos α · 2 t_top.':'t = x / (v₀ cos α), then y = v₀ sin α · t − ½ g t².',
   sol:`\\(v_{0x}\\approx${fmt(vx,4)},\\;v_{0y}\\approx${fmt(vy,4)}\\). `+(l===0?`\\(t_{top}=\\frac{${fmt(vy,4)}}{9.81}\\approx${fmt(tt,4)}\\) s, \\(y_{max}\\approx${fmt(ym,4)}\\) m`:l===1?`\\(t_{flight}=2t_{top}\\approx${fmt(2*tt,4)}\\) s, range \\(\\approx${fmt(rg,4)}\\) m`:`\\(t=\\frac{${xw}}{${fmt(vx,4)}}\\approx${fmt(tw,4)}\\) s, \\(y\\approx${fmt(yw,4)}\\) m`)}}},
{id:'5.2',ch:5,name:'Brakes',tag:'v² = v₀² + 2aΔx',lv:3,
 brief:L('Tancul trebuie să frâneze înainte de marginea podului. Folosești formulele cu accelerație constantă (deceleration = accelerație negativă).','The tank has to brake before the edge of the bridge. You use the constant-acceleration formulas (deceleration = a negative acceleration).'),
 learn:[
  [L('Trei formule, pentru a constant: \\(v=v_0+a t\\), \\(x=x_0+v_0t+\\tfrac12at^2\\), și cea fără timp: \\(v^2=v_0^2+2a\\,\\Delta x\\). Alegi formula care conține exact ce știi și ce cauți.','Three formulas, for constant a: \\(v=v_0+a t\\), \\(x=x_0+v_0t+\\tfrac12at^2\\), and the timeless one: \\(v^2=v_0^2+2a\\,\\Delta x\\). Pick the formula that contains exactly what you know and what you want.'),()=>{ground(4);tank([3,4.7],0,'',0.9);arrow([4,6.2],[8,6.2],C.you,3,'v₀',0,-10);arrow([8,5.8],[6,5.8],C.en,3,'a < 0',0,22);el('rect',{x:X(13),y:Y(4),width:X(3),height:Y(0)-Y(4),fill:C.bg},LY)}],
  [L('Distanța de oprire: la final v = 0, deci \\(0=v_0^2+2a\\,\\Delta x\\) și \\(\\Delta x=-\\frac{v_0^2}{2a}\\). Exemplu: 20 m/s, a = −5 m/s² dă 40 m.','Stopping distance: at the end v = 0, so \\(0=v_0^2+2a\\,\\Delta x\\) and \\(\\Delta x=-\\frac{v_0^2}{2a}\\). Example: 20 m/s, a = −5 m/s² gives 40 m.'),()=>{ground(4);tank([2,4.7],0,'',0.9);tank([11,4.7],0,'',0.9);arrow([2,3.3],[11,3.3],C.you,2,'Δx = 40 m',0,18);lb([11,6.5],'v = 0',C.ok)}],
  [L('Timpul de oprire vine din \\(v=v_0+at\\): \\(t=-\\frac{v_0}{a}\\). Viteza după o distanță: \\(v=\\sqrt{v_0^2+2a\\Delta x}\\) (dacă sub radical iese negativ, tancul s-a oprit înainte).','The stopping time comes from \\(v=v_0+at\\): \\(t=-\\frac{v_0}{a}\\). The speed after a distance: \\(v=\\sqrt{v_0^2+2a\\Delta x}\\) (if the radicand comes out negative, the tank stopped earlier).'),()=>{ground(4);tank([2,4.7],0,'',0.9);tank([7,4.7],0,'',0.9);arrow([7.9,6.2],[9.6,6.2],C.you,3,'v = ?',0,-10);arrow([2,3.3],[7,3.3],C.mute,2,'Δx',0,18)}]],
 gen(l){const v0=R(10,30),a=-pick([2,2.5,3,4,5,6,8]),stop=-v0*v0/(2*a),dx=Math.round(stop*pick([0.3,0.5,0.7])),vd=Math.sqrt(v0*v0+2*a*dx),ts=-v0/a,k=12/stop;
  return{q:`Tank at <b>v₀ = ${v0} m/s</b> brakes with <b>a = ${a} m/s²</b>. `+(l===0?'Stopping distance?':l===1?`Speed after <b>${dx} m</b> of braking?`:'Stopping time, and the stopping distance?'),
   f:l===0?[['Δx (m)',stop,0.05]]:l===1?[['v (m/s)',vd,0.02]]:[['t (s)',ts,0.01],['Δx (m)',stop,0.05]],
   draw(v){ground(4);el('rect',{x:X(1.5+stop*k+0.4),y:Y(4),width:640,height:Y(0)-Y(4),fill:C.bg},LY);lb([1.5+stop*k+0.4,4],'edge',C.en,0,18,'middle',12);
     const at=v?(l===1?dx:(l===0?v[0]:v[1])):0;tank([1.5+Math.min(at,stop+3)*k,4.7],0,'',0.9);if(l===1&&v)lb([1.5+dx*k,6.5],'v = '+fmt(v[0]),C.you)},
   fire(v){const ok=l===0?Math.abs(v[0]-stop)<=0.05:l===1?Math.abs(v[0]-vd)<=0.02:Math.abs(v[0]-ts)<=0.01&&Math.abs(v[1]-stop)<=0.05;return ok?'Tank stops exactly where the AI predicted.':(l!==1&&(l===0?v[0]:v[1])<stop-0.05?'The tank would still be rolling there.':'Check the formula and the sign of a.')},
   hint:l===0?'0 = v₀² + 2aΔx.':l===1?'v = √(v₀² + 2aΔx).':'t = −v₀/a; Δx = −v₀²/(2a).',
   sol:l===1?`\\(v=\\sqrt{${v0}^2+2(${a})(${dx})}\\approx${fmt(vd,4)}\\) m/s`:(l===2?`\\(t=-\\frac{${v0}}{${a}}\\approx${fmt(ts,4)}\\) s, `:'')+`\\(\\Delta x=-\\frac{${v0}^2}{2(${a})}\\approx${fmt(stop,4)}\\) m`}}}
);

/* ---- chapter 6: dot product ---- */
function guard(p,f,half,col='rgba(232,147,127,0.16)'){const a=Math.atan2(f[1],f[0])/D,r=6;const pts=[P(p)];for(let i=0;i<=24;i++){const t=(a-half+2*half*i/24)*D;pts.push(P([p[0]+r*Math.cos(t),p[1]+r*Math.sin(t)]))}
  el('polygon',{points:pts.join(' '),fill:col,stroke:'rgba(232,147,127,0.5)'},LY);enemy(p,true);arrow(p,add(p,mul(f,1.4/len(f))),C.en,3)}
function wall(p,n,w=5){const t=[-n[1],n[0]],u=mul(t,w/2/len(t));ln(sub(p,u),add(p,u),'#AAAA55',8).setAttribute('stroke-dasharray','6 2')}
TK.push(
{id:'6.1',ch:6,name:'Vision cone',tag:'Dot product',lv:3,
 brief:L('Garda vede doar în fața ei, într-un con. Stealth-ul tău depinde de un singur număr: <strong>dot product</strong>-ul dintre direcția în care se uită garda și direcția spre tine.','The guard only sees in front of it, inside a cone. Your stealth depends on one number: the <strong>dot product</strong> between where the guard looks and the direction to you.'),
 learn:[
  [L('Formula pe componente: \\(\\vec a\\cdot\\vec b=a_xb_x+a_yb_y\\). Rezultatul e un <strong>număr</strong>, nu un vector.','The component formula: \\(\\vec a\\cdot\\vec b=a_xb_x+a_yb_y\\). The result is a <strong>number</strong>, not a vector.'),()=>{arrow([4,4],[9,6],C.ally,3,'a = (5, 2)',0,-12);arrow([4,4],[6,8],C.en,3,'b = (2, 4)',-40,0);lb([11,3],'a · b = 5·2 + 2·4 = 18',C.you)}],
  [L('Semnul îți spune unde e celălalt: <strong>pozitiv</strong> = în față (sub 90°), <strong>zero</strong> = exact în lateral, <strong>negativ</strong> = în spate. E cel mai ieftin test „mă vede?”.','The sign tells you where the other one is: <strong>positive</strong> = in front (under 90°), <strong>zero</strong> = exactly sideways, <strong>negative</strong> = behind. It is the cheapest “can it see me?” test.'),()=>{const G=[8,5];el('rect',{x:X(8),y:0,width:320,height:400,fill:'rgba(143,214,166,0.08)'},LY);enemy(G);arrow(G,[10,5],C.en,3,'f',0,-10);tank([12.5,7.5],0,'+',0.1);tank([8,8.5],0,'0',0.1);tank([3.5,3],0,'−',0.1)}],
  [L('Formula geometrică: \\(\\vec a\\cdot\\vec b=\\|\\vec a\\|\\,\\|\\vec b\\|\\cos\\varphi\\). Deci unghiul dintre ei e \\(\\varphi=\\arccos\\frac{\\vec a\\cdot\\vec b}{\\|\\vec a\\|\\,\\|\\vec b\\|}\\). Ești văzut dacă φ e mai mic decât jumătatea conului.','The geometric formula: \\(\\vec a\\cdot\\vec b=\\|\\vec a\\|\\,\\|\\vec b\\|\\cos\\varphi\\). So the angle between them is \\(\\varphi=\\arccos\\frac{\\vec a\\cdot\\vec b}{\\|\\vec a\\|\\,\\|\\vec b\\|}\\). You are seen if φ is smaller than half the cone.'),()=>{const G=[5,4];guard(G,[2,1],35);tank([11,6.5],0,'YOU',0.1);ln(G,[11,6.5],C.ally,1.5,'4 4');arcA(G,2,Math.atan2(1,2)/D,Math.atan2(2.5,6)/D,C.you);lb([7.6,5.3],'φ',C.you)}]],
 gen(l){let G,f,Pp,d;do{G=[R(3,8),R(3,7)];f=pick([[1,0],[0,1],[-1,0],[0,-1],[1,1],[2,1],[-1,2],[3,-1],[1,-2]]);Pp=[R(1,15),R(2,9)];d=sub(Pp,G)}while(len(d)<2||len(d)>7||(l===0&&Math.abs(dt(f,d))<1));
  const dp=dt(f,d),phi=Math.acos(dp/len(f)/len(d))/D,half=pick([30,40,45,60]),seen=phi<half?1:0;
  return{q:`Guard at <b>G = (${G})</b> looks along <b>f = (${f})</b>. You are at <b>P = (${Pp})</b>. `+(l===0?'Dot product f · (P − G)? (positive = you are in front)':l===1?'Angle φ between f and the direction to you, in degrees?':`Cone half-angle is <b>${half}°</b>. Give φ, and enter <b>1</b> if the guard sees you or <b>0</b> if not.`),
   f:l===0?[['f · d',dp,0.001]]:l===1?[['φ (°)',phi,0.1]]:[['φ (°)',phi,0.1],['seen (1/0)',seen,0.01]],
   draw(v){guard(G,f,l===2?half:90,l===2?undefined:'rgba(232,147,127,0.07)');ln(G,Pp,C.mute,1.5,'4 4');tank(Pp,0,'YOU',0.1);if(v&&l>0){const a=Math.atan2(f[1],f[0])/D,b=Math.atan2(d[1],d[0])/D;let e=((b-a)%360+540)%360-180;arcA(G,1.6,a,a+Math.sign(e)*v[0],okv([v[0]],[phi],0.11)?C.ok:C.you)}},
   fire(v){if(l===0)return Math.abs(v[0]-dp)<0.01?(dp>0?'Correct: positive, you are in front of the guard.':dp<0?'Correct: negative, you are behind the guard.':'Correct: zero, exactly sideways.'):'Not the dot product: multiply x by x and y by y, then add.';
     const ok=Math.abs(v[0]-phi)<=0.1;if(l===1)return ok?'Angle confirmed.':'Use arccos( f·d / (‖f‖‖d‖) ).';if(ok&&Math.abs(v[1]-seen)<0.01){boom(Pp,!seen);return seen?'Correct: SPOTTED, φ < half-angle.':'Correct: you stay hidden, φ > half-angle.'}return ok?'Angle right, but compare it with the half-angle.':'Angle off.'},
   hint:l===0?'d = P − G, then f·d = fx·dx + fy·dy.':'φ = arccos( f·d / (‖f‖·‖d‖) ).',
   sol:`\\(\\vec d=P-G=(${d}),\\;\\vec f\\cdot\\vec d=${dp}\\)`+(l>0?`, \\(\\varphi=\\arccos\\frac{${dp}}{${fmt(len(f),4)}\\cdot${fmt(len(d),4)}}\\approx${fmt(phi,3)}^\\circ\\)`:'')+(l===2?(seen?' < ':' > ')+half+'°':'')}}},
{id:'6.2',ch:6,name:'Sun shading',tag:'n · l',lv:2,
 brief:L('Pereții trebuie luminați de soare: cu cât fața se uită mai direct spre soare, cu atât e mai luminoasă. Asta e <strong>Lambert lighting</strong>, iar formula e un dot product.','The walls have to be lit by the sun: the more directly a face looks at the sun, the brighter it is. This is <strong>Lambert lighting</strong>, and the formula is a dot product.'),
 learn:[
  [L('Fiecare față are o <strong>normală</strong> \\(\\hat n\\), un vector de lungime 1 perpendicular pe ea. \\(\\hat l\\) e direcția <strong>spre</strong> soare, tot de lungime 1.','Each face has a <strong>normal</strong> \\(\\hat n\\), a length-1 vector perpendicular to it. \\(\\hat l\\) is the direction <strong>towards</strong> the sun, also length 1.'),()=>{wall([8,3],[0,1],7);arrow([8,3],[8,5],C.ally,3,'n̂',14,0);el('circle',{cx:X(12),cy:Y(8),r:18,fill:C.you},LY);arrow([8,3],[9.4,4.4],C.you,3,'l̂',16,4)}],
  [L('Luminozitatea: \\(b=\\max(0,\\;\\hat n\\cdot\\hat l)\\). Pentru vectori unitate, dot-ul e chiar \\(\\cos\\varphi\\): 1 când soarele e drept deasupra, 0 la 90°. Dacă vectorii nu sunt unitate, întâi îi <strong>normalizezi</strong>.','Brightness: \\(b=\\max(0,\\;\\hat n\\cdot\\hat l)\\). For unit vectors the dot is exactly \\(\\cos\\varphi\\): 1 when the sun is straight above, 0 at 90°. If the vectors are not unit length, <strong>normalize</strong> them first.'),()=>{[[3,1],[8,0.7],[13,0.25]].forEach(([x,b],i)=>{const g=Math.round(60+180*b);el('rect',{x:X(x-1.5),y:Y(5),width:3*U,height:2*U,fill:'rgb('+g+','+Math.round(g*0.9)+','+Math.round(g*0.6)+')'},LY);lb([x,2.5],'b = '+b,C.ink)})}]],
 gen(l){const n0=l===0?[0,1]:pick([[1,2],[2,1],[-1,3],[3,4],[-2,1],[1,1]]),l0=pick([[1,3],[2,2],[-1,4],[3,1],[2,5],[-2,3],[4,1]]),n=mul(n0,1/len(n0)),ll=mul(l0,1/len(l0)),b=Math.max(0,dt(n,ll));
  return{q:`Wall normal <b>n = (${n0})</b>, direction to the sun <b>l = (${l0})</b>${l===0?'':' (neither is unit length)'}. Brightness b = max(0, n̂ · l̂)?`,f:[['b',b,0.005]],
   draw(v){const C0=[6,3.5];wall(C0,n0,6);arrow(C0,add(C0,mul(n,2)),C.ally,3,'n̂',14,0);el('circle',{cx:X(C0[0]+5*ll[0]),cy:Y(C0[1]+5*ll[1]),r:16,fill:C.you},LY);ln(C0,add(C0,mul(ll,4.2)),C.you,2,'5 5');
     const bb=v?Math.max(0,Math.min(1,v[0])):0.15,g=Math.round(40+200*bb);el('rect',{x:X(12),y:Y(6.5),width:3*U,height:3*U,rx:8,fill:'rgb('+g+','+Math.round(g*0.9)+','+Math.round(g*0.6)+')',stroke:C.mute},LY);lb([13.5,3],v?'b = '+fmt(v[0],3):'b = ?',C.ink,0,0,'middle',13)},
   fire(v){return Math.abs(v[0]-b)<=0.005?'Shader output matches.':'Normalize both vectors, then dot them.'},
   hint:'n̂ = n/‖n‖, l̂ = l/‖l‖, b = n̂x·l̂x + n̂y·l̂y.',
   sol:`\\(\\hat n\\approx${vt(n)},\\;\\hat l\\approx${vt(ll)},\\;\\hat n\\cdot\\hat l\\approx${fmt(dt(n,ll),4)}\\Rightarrow b\\approx${fmt(b,4)}\\)`}}},
{id:'6.3',ch:6,name:'Ricochet',tag:'Reflection',lv:3,
 brief:L('Gloanțele ricoșează din pereți. Viteza reflectată se calculează cu un dot product și normala peretelui.','Bullets ricochet off walls. The reflected velocity is computed with a dot product and the wall’s normal.'),
 learn:[
  [L('Descompui viteza \\(\\vec v\\) în partea de-a lungul normalei, \\((\\vec v\\cdot\\hat n)\\hat n\\), și partea paralelă cu peretele. La ricoșeu, doar partea de-a lungul normalei își schimbă semnul.','Split the velocity \\(\\vec v\\) into the part along the normal, \\((\\vec v\\cdot\\hat n)\\hat n\\), and the part parallel to the wall. On a ricochet only the part along the normal flips its sign.'),()=>{wall([8,3],[0,1],12);arrow([4,7],[8,3],C.you,3,'v',-14,0);arrow([8,3],[8,5],C.ally,3,'n̂',14,0);arrow([8,3],[12,7],C.ok,3,'r',14,0)}],
  [L('De aceea scazi componenta de două ori: \\(\\vec r=\\vec v-2(\\vec v\\cdot\\hat n)\\,\\hat n\\). Exemplu: v = (3, −2), n̂ = (0, 1): v·n̂ = −2, deci r = (3, −2) − 2(−2)(0, 1) = (3, 2).','That is why you subtract it twice: \\(\\vec r=\\vec v-2(\\vec v\\cdot\\hat n)\\,\\hat n\\). Example: v = (3, −2), n̂ = (0, 1): v·n̂ = −2, so r = (3, −2) − 2(−2)(0, 1) = (3, 2).'),()=>{wall([8,3],[0,1],12);arrow([5,5],[8,3],C.you,3,'v = (3, −2)',-50,0);arrow([8,3],[11,5],C.ok,3,'r = (3, 2)',40,0)}],
  [L('Atenție: n̂ trebuie să fie <strong>unitate</strong>. Dacă peretele îți dă n = (1, 1), întâi îl împarți la √2.','Careful: n̂ must be <strong>unit length</strong>. If the wall gives you n = (1, 1), divide it by √2 first.'),()=>{wall([8,4],[1,1],8);arrow([8,4],add([8,4],mul([1,1],1.4/Math.SQRT2)),C.ally,3,'n̂ = (1, 1)/√2',40,0)}]],
 gen(l){const n0=l===0?pick([[0,1],[1,0],[-1,0]]):l===1?pick([[0.6,0.8],[0.8,0.6],[-0.6,0.8]]):pick([[1,1],[1,2],[2,1],[-1,2],[3,4]]),n=mul(n0,1/len(n0));let v;do{v=[R(-4,4),R(-4,4)]}while(dt(v,n)>=-0.5);
  const r=sub(v,mul(n,2*dt(v,n))),W=[8,5];
  return{q:`Bullet velocity <b>v = (${v})</b> hits a wall with normal <b>n = (${n0})</b>${l===2?' (not unit length)':''}. Reflected velocity r?`,f:[['rx',r[0],0.01],['ry',r[1],0.01]],
   draw(w){wall(W,n0,9);arrow(W,add(W,mul(n,1.6)),C.ally,3,'n̂',14,0);arrow(sub(W,mul(v,0.8)),W,C.you,3,'v',-12,0);if(w)arrow(W,add(W,mul([w[0],w[1]],0.8)),okv(w,r,0.011)?C.ok:C.en,3,'r',12,0)},
   fire(w){return okv(w,r,0.011)?'Clean ricochet.':(okv(w,mul(v,-1),0.011)?'That just sends the bullet back. Only the normal part flips.':'The bounce looks wrong.')},
   hint:'r = v − 2 (v·n̂) n̂.',
   sol:`\\(\\hat n\\approx${vt(n)},\\;\\vec v\\cdot\\hat n\\approx${fmt(dt(v,n),4)},\\;\\vec r\\approx${vt(r)}\\)`}}}
);

/* ---- chapter 7: cross product ---- */
function tri3(A,B,Cp,k,fill='rgba(143,180,227,0.18)'){el('polygon',{points:[A,B,Cp].map(p=>P(iso(p,k))).join(' '),fill,stroke:C.ally,'stroke-width':2},LY);[[A,'A'],[B,'B'],[Cp,'C']].forEach(([p,n])=>{dot(iso(p,k),C.ally,5);lb(iso(p,k),n,C.ally,0,-10,'middle',13)})}
TK.push(
{id:'7.1',ch:7,name:'Turn left or right?',tag:'2D cross (sign)',lv:2,
 brief:L('Drona AI trebuie să știe în ce parte să vireze ca să ajungă la țintă. Semnul cross product-ului îți spune <strong>stânga sau dreapta</strong>.','The AI drone has to know which way to turn to reach the target. The sign of the cross product tells you <strong>left or right</strong>.'),
 learn:[
  [L('Pentru vectori 2D, cross product-ul e doar componenta z: \\(\\vec f\\times\\vec d=f_x d_y-f_y d_x\\). Ăsta e și determinantul matricei cu f și d pe coloane.','For 2D vectors the cross product is just the z-component: \\(\\vec f\\times\\vec d=f_x d_y-f_y d_x\\). It is also the determinant of the matrix with f and d as columns.'),()=>{tank([5,4],0,'',1.2);arrow([5,4],[9,4],C.ally,3,'f = (4, 0)',0,22);arrow([5,4],[8,7],C.en,3,'d = (3, 3)',-30,-6);lb([11,2.5],'4·3 − 0·3 = 12 > 0',C.ok)}],
  [L('<strong>Pozitiv</strong>: d e în stânga lui f (sens trigonometric) → virezi stânga. <strong>Negativ</strong>: în dreapta → virezi dreapta. <strong>Zero</strong>: drept înainte sau drept înapoi.','<strong>Positive</strong>: d is to the left of f (counterclockwise) → turn left. <strong>Negative</strong>: to the right → turn right. <strong>Zero</strong>: straight ahead or straight behind.'),()=>{const T=[8,5];el('rect',{x:0,y:0,width:640,height:Y(5),fill:'rgba(143,214,166,0.07)'},LY);el('rect',{x:0,y:Y(5),width:640,height:Y(0)-Y(5),fill:'rgba(232,147,127,0.07)'},LY);tank(T,0,'',1.2);lb([8,8.5],L('> 0 : stânga','> 0 : left'),C.ok);lb([8,2],L('< 0 : dreapta','< 0 : right'),C.en)}],
  [L('Valoarea absolută e \\(\\|\\vec f\\|\\,\\|\\vec d\\|\\sin\\varphi\\): aria paralelogramului dintre ei. Combinat cu dot product-ul (care dă \\(\\cos\\varphi\\)), îți dă unghiul cu semn: \\(\\varphi=\\text{atan2}(\\vec f\\times\\vec d,\\;\\vec f\\cdot\\vec d)\\).','The absolute value is \\(\\|\\vec f\\|\\,\\|\\vec d\\|\\sin\\varphi\\): the area of the parallelogram between them. Combined with the dot product (which gives \\(\\cos\\varphi\\)), it gives the signed angle: \\(\\varphi=\\text{atan2}(\\vec f\\times\\vec d,\\;\\vec f\\cdot\\vec d)\\).'),()=>{el('polygon',{points:[[5,4],[9,4],[12,7],[8,7]].map(P).join(' '),fill:'rgba(230,183,67,0.15)',stroke:C.you},LY);arrow([5,4],[9,4],C.ally,3,'f',0,22);arrow([5,4],[8,7],C.en,3,'d',-12,0);lb([8.5,5.5],L('aria = 12','area = 12'),C.you)}]],
 gen(l){let T,f,E,d;do{T=[R(4,12),R(3,7)];f=pick([[1,0],[0,1],[-1,0],[2,1],[1,-2],[-1,-1],[3,1]]);E=[R(1,15),R(2,9)];d=sub(E,T)}while(len(d)<2||Math.abs(f[0]*d[1]-f[1]*d[0])<1);
  const z=f[0]*d[1]-f[1]*d[0],sa=Math.atan2(z,dt(f,d))/D,a0=Math.atan2(f[1],f[0])/D;
  return{q:`Drone at <b>(${T})</b> heads along <b>f = (${f})</b>. Target at <b>(${E})</b>. `+(l===0?'2D cross product f × d (with d = target − drone)? Positive = turn left.':'Signed turn angle in degrees (positive = left), using atan2(f × d, f · d)?'),
   f:l===0?[['f × d',z,0.001]]:[['turn (°)',sa,0.2]],mod:l?360:0,
   draw(v){const a=v&&l===1?a0+v[0]:a0;tank(T,a,'',1.2);ln(T,add(T,mul(f,2/len(f))),C.mute,1.5,'4 4');enemy(E);if(v&&l===1)arcA(T,1.8,a0,a,Math.abs(v[0]-sa)<0.21?C.ok:C.you);if(v&&l===0)lb(T,(v[0]>0?'⟲ left':v[0]<0?'⟳ right':'?'),C.you,0,-34)},
   fire(v){if(l===0){const ok=Math.abs(v[0]-z)<0.01;return ok?(z>0?'Correct: positive, the drone turns LEFT.':'Correct: negative, the drone turns RIGHT.'):'Remember: fx·dy − fy·dx.'}const ok=Math.abs(v[0]-sa)<=0.2;if(ok)shot(T,E,C.ok);return ok?'Drone locked on.':'Turn angle off.'},
   hint:l===0?'d = target − drone; f × d = fx·dy − fy·dx.':'atan2(cross, dot), cross first.',
   sol:`\\(\\vec d=(${d}),\\;\\vec f\\times\\vec d=${f[0]}\\cdot${d[1]<0?'('+d[1]+')':d[1]}-${f[1]<0?'('+f[1]+')':f[1]}\\cdot${d[0]<0?'('+d[0]+')':d[0]}=${z}\\)`+(l?`, \\(\\vec f\\cdot\\vec d=${dt(f,d)},\\;\\text{atan2}\\approx${fmt(sa,3)}^\\circ\\)`:'')}}},
{id:'7.2',ch:7,name:'Terrain normal',tag:'3D cross product',lv:3,
 brief:L('Terenul e făcut din triunghiuri. Pentru lumini și pentru ca tancul să stea înclinat pe pantă, fiecare triunghi are nevoie de o <strong>normală</strong>, iar uneori și de <strong>arie</strong>.','The terrain is made of triangles. For lighting, and so the tank tilts on the slope, each triangle needs a <strong>normal</strong>, and sometimes its <strong>area</strong>.'),
 learn:[
  [L('În 3D, \\(\\vec a\\times\\vec b\\) e un <strong>vector</strong> perpendicular pe amândoi: \\(\\vec a\\times\\vec b=(a_yb_z-a_zb_y,\\;a_zb_x-a_xb_z,\\;a_xb_y-a_yb_x)\\). Truc: pentru fiecare componentă, acoperi coloana ei și faci determinantul 2×2 rămas (cu − la mijloc).','In 3D, \\(\\vec a\\times\\vec b\\) is a <strong>vector</strong> perpendicular to both: \\(\\vec a\\times\\vec b=(a_yb_z-a_zb_y,\\;a_zb_x-a_xb_z,\\;a_xb_y-a_yb_x)\\). Trick: for each component, cover its column and take the 2×2 determinant that is left (with − in the middle).'),()=>{const k=1;axes3(k);arrow(iso([0,0,0],k),iso([3,0,0],k),C.ally,3,'a',0,18);arrow(iso([0,0,0],k),iso([0,3,0],k),C.en,3,'b',0,18);arrow(iso([0,0,0],k),iso([0,0,3],k),C.you,3,'a × b',36,0)}],
  [L('Ordinea contează: \\(\\vec b\\times\\vec a=-(\\vec a\\times\\vec b)\\). Regula mâinii drepte: degetele de la a spre b, iar degetul mare arată direcția lui a × b.','Order matters: \\(\\vec b\\times\\vec a=-(\\vec a\\times\\vec b)\\). Right-hand rule: curl your fingers from a to b and your thumb shows a × b.'),()=>{const k=1;axes3(k);arrow(iso([0,0,0],k),iso([0,0,3],k),C.you,3,'a × b',36,0);arrow(iso([0,0,0],k),iso([0,0,-2],k),C.en,3,'b × a',36,0)}],
  [L('Pentru triunghiul ABC: \\(\\vec n=(B-A)\\times(C-A)\\) e normala, iar <strong>aria</strong> e \\(\\tfrac12\\|\\vec n\\|\\) (jumătate din paralelogram).','For triangle ABC: \\(\\vec n=(B-A)\\times(C-A)\\) is the normal, and the <strong>area</strong> is \\(\\tfrac12\\|\\vec n\\|\\) (half the parallelogram).'),()=>{const k=0.9,A=[0,0,1],B=[4,0,2],Cp=[0,4,0];axes3(k);tri3(A,B,Cp,k);const n=cr3(sub3(B,A),sub3(Cp,A)),c=[4/3,4/3,1],nn=n.map(x=>x/len3(n)*2.5);arrow(iso(c,k),iso(c.map((x,i)=>x+nn[i]),k),C.you,3,'n',14,0)}]],
 gen(l){const r3=()=>[R(-3,3),R(-3,3),R(-2,3)];let a,b,A,B,Cp,n;
  do{if(l===0){a=r3();b=r3();n=cr3(a,b)}else{A=[R(0,2),R(0,2),R(0,2)];B=[R(2,4),R(0,1),R(0,3)];Cp=[R(0,1),R(2,4),R(0,3)];a=sub3(B,A);b=sub3(Cp,A);n=cr3(a,b)}}while(len3(n)<1);
  const area=len3(n)/2;
  return{q:l===0?`Cross product <b>a × b</b> for <b>a = (${a})</b>, <b>b = (${b})</b>?`:`Terrain triangle <b>A = (${A})</b>, <b>B = (${B})</b>, <b>C = (${Cp})</b>. `+(l===1?'Normal n = (B − A) × (C − A)?':'Area of the triangle?'),
   f:l===2?[['area',area,0.01]]:[['x',n[0],0.001],['y',n[1],0.001],['z',n[2],0.001]],
   draw(v){const k=l===0?0.7:0.85;axes3(k);const O=l===0?[0,0,0]:A,c=l===0?O:[(A[0]+B[0]+Cp[0])/3,(A[1]+B[1]+Cp[1])/3,(A[2]+B[2]+Cp[2])/3];
     if(l===0){arrow(iso(O,k),iso(a,k),C.ally,3,'a',0,16);arrow(iso(O,k),iso(b,k),C.en,3,'b',0,16)}else tri3(A,B,Cp,k);
     const sc=2.2/len3(n),show=v&&l<2?v:(l===2?null:null);arrow(iso(c,k),iso(c.map((x,i)=>x+n[i]*sc),k),'rgba(230,183,67,0.25)',2);
     if(show){const L3=len3(show)||1;arrow(iso(c,k),iso(c.map((x,i)=>x+show[i]*2.2/L3),k),okv(show,n,0.01)?C.ok:C.you,3,'n',14,0)}},
   fire(v){const ok=l===2?Math.abs(v[0]-area)<=0.01:okv(v,n,0.001);if(ok)return l===2?'Area confirmed.':'Normal confirmed: perpendicular to both edges.';if(l<2&&okv(v,n.map(x=>-x),0.001))return 'Pointing the wrong way: you computed b × a.';return l===2?'Area = ½ ‖(B − A) × (C − A)‖.':'Check each component with the cover-the-column trick.'},
   hint:l===2?'n = (B − A) × (C − A), area = ½ √(nx² + ny² + nz²).':'(ay·bz − az·by, az·bx − ax·bz, ax·by − ay·bx).',
   sol:(l?`\\(B-A=(${a}),\\;C-A=(${b})\\), `:'')+`\\(\\vec n=(${n})\\)`+(l===2?`, \\(\\tfrac12\\|\\vec n\\|=\\tfrac12\\sqrt{${n[0]**2+n[1]**2+n[2]**2}}\\approx${fmt(area,4)}\\)`:'')}}}
);

/* ---- chapter 8: dynamics ---- */
function ramp(th,len=11){const A=[2,2],B=[2+len*Math.cos(th*D),2],Cc=[2+len*Math.cos(th*D),2+len*Math.sin(th*D)];
  el('polygon',{points:[A,B,Cc].map(P).join(' '),fill:'#0a1a00',stroke:'#33AA33','stroke-width':2},LY);arcA(A,1.4,0,th,C.mute);lb([3.8,2.4],th+'°',C.mute,0,0,'start',13);return{A,Cc,u:[Math.cos(th*D),Math.sin(th*D)]}}
function onRamp(R0,s,th){const p=add(R0.A,mul(R0.u,s));const q=add(p,mul([-R0.u[1],R0.u[0]],0.42));crate(add(p,mul([-R0.u[1],R0.u[0]],0.02)),th,'#c9a227',0.8);return q}
function lift(y,a,lab){el('rect',{x:X(6),y:Y(9.6),width:4*U,height:8.6*U,fill:'none',stroke:C.mute,'stroke-dasharray':'4 6'},LY);ln([8,9.6],[8,y+2.6],C.mute,1.5);
  el('rect',{x:X(6.3),y:Y(y+2.6),width:3.4*U,height:2.6*U,rx:6,fill:'#001133',stroke:C.ally,'stroke-width':2},LY);asc([8,y+0.2],['[SCALE]'],C.ok,11);
  asc([8,y+1.2],[' o ','/|\\','/ \\'],C.you,15);if(a)arrow([11,y+1],[11,y+1+Math.sign(a)*1.6],C.en,3,'a',14,0);if(lab)lb([8,y],lab,C.you,0,18,'middle',13)}
TK.push(
{id:'8.1',ch:8,name:'Ramp slide',tag:'Incline: g sin θ',lv:3,
 brief:L('Cutiile de muniție alunecă pe o rampă (fără frecare) spre tanc. Fizica jocului are nevoie de accelerație, de forța normală și de viteza de la bază.','Ammo crates slide down a (frictionless) ramp towards the tank. The game physics needs the acceleration, the normal force and the speed at the bottom.'),
 learn:[
  [L('Free-body diagram: pe cutie acționează doar greutatea \\(W=mg\\) (în jos) și normala N (perpendicular pe rampă). Alegi axele de-a lungul rampei și perpendicular pe ea.','Free-body diagram: only the weight \\(W=mg\\) (straight down) and the normal N (perpendicular to the ramp) act on the crate. Choose axes along the ramp and perpendicular to it.'),()=>{const R0=ramp(30);const q=onRamp(R0,6,30);arrow(q,add(q,[0,-2.2]),C.en,3,'W = mg',40,0);arrow(q,add(q,mul([-R0.u[1],R0.u[0]],1.9)),C.ally,3,'N',-12,0)}],
  [L('Descompui greutatea: de-a lungul rampei \\(mg\\sin\\theta\\), perpendicular \\(mg\\cos\\theta\\). Pe perpendiculară nu există mișcare, deci \\(N=mg\\cos\\theta\\).','Split the weight: along the ramp \\(mg\\sin\\theta\\), perpendicular \\(mg\\cos\\theta\\). There is no motion perpendicular to the ramp, so \\(N=mg\\cos\\theta\\).'),()=>{const R0=ramp(30);const q=onRamp(R0,6,30);arrow(q,add(q,[0,-2.2]),C.mute,2);arrow(q,add(q,mul(R0.u,-1.1)),C.you,3,'mg sin θ',0,-14);arrow(q,add(q,mul([R0.u[1],-R0.u[0]],1.9)),C.en,3,'mg cos θ',50,6)}],
  [L('Newton 2 de-a lungul rampei: \\(mg\\sin\\theta=ma\\), deci \\(a=g\\sin\\theta\\), indiferent de masă. Viteza după distanța d, pornind din repaus: \\(v=\\sqrt{2ad}\\) (formula fără timp).','Newton 2 along the ramp: \\(mg\\sin\\theta=ma\\), so \\(a=g\\sin\\theta\\), whatever the mass. The speed after a distance d, starting from rest: \\(v=\\sqrt{2ad}\\) (the timeless formula).'),()=>{const R0=ramp(30);onRamp(R0,1.2,30);arrow(add(R0.A,mul(R0.u,8)),add(R0.A,mul(R0.u,3)),C.you,2,'d',0,-16);lb([10,7.5],'a = 9.81 · sin 30° = 4.905 m/s²',C.ok)}]],
 gen(l){const th=R(15,50),m=R(5,40),d=R(3,12),a=G9*Math.sin(th*D),N=m*G9*Math.cos(th*D),v=Math.sqrt(2*a*d);
  return{q:`Crate of <b>${m} kg</b> on a frictionless ramp at <b>θ = ${th}°</b>, g = 9.81. `+(l===0?'Acceleration down the ramp?':l===1?'Normal force N?':`It starts from rest and slides <b>${d} m</b>. Speed at the bottom?`),
   f:[[l===0?'a (m/s²)':l===1?'N (newtons)':'v (m/s)',l===0?a:l===1?N:v,l===1?0.05:0.01]],
   draw(w){const R0=ramp(th);const dd=l===2?d:6,s=Math.min(10.5,1+dd*0.85);if(l===2)arrow(add(R0.A,mul(R0.u,s)),add(R0.A,mul(R0.u,1)),C.mute,1.5,d+' m',0,-14);
     const q=onRamp(R0,w&&l===2?1:s*0.6+0.4,th);if(w)lb([11.5,8.6],(l===0?'a = ':l===1?'N = ':'v = ')+fmt(w[0],3),okv(w,[l===0?a:l===1?N:v],l===1?0.051:0.011)?C.ok:C.you)},
   fire(w){const t=l===0?a:l===1?N:v,ok=Math.abs(w[0]-t)<=(l===1?0.05:0.01);return ok?'Physics step verified.':(l===0&&Math.abs(w[0]-G9*Math.cos(th*D))<0.02?'That is g cos θ: along the ramp you need sin.':'Not quite.')},
   hint:l===0?'a = g sin θ.':l===1?'N = m g cos θ.':'a = g sin θ, then v = √(2 a d).',
   sol:l===0?`\\(a=9.81\\sin${th}^\\circ\\approx${fmt(a,4)}\\)`:l===1?`\\(N=${m}\\cdot9.81\\cos${th}^\\circ\\approx${fmt(N,4)}\\) N`:`\\(a\\approx${fmt(a,4)},\\;v=\\sqrt{2\\cdot${fmt(a,4)}\\cdot${d}}\\approx${fmt(v,4)}\\) m/s`}}},
{id:'8.2',ch:8,name:'Cargo lift',tag:'Apparent weight',lv:3,
 brief:L('În buncăr e un lift cu un cântar în podea. UI-ul arată ce indică cântarul, care se schimbă când liftul accelerează.','The bunker has a lift with a scale in the floor. The UI shows what the scale reads, and that changes when the lift accelerates.'),
 learn:[
  [L('Pe pasager acționează greutatea mg (în jos) și normala N de la podea (în sus). Cântarul măsoară <strong>N</strong>, nu greutatea.','Two forces act on the passenger: the weight mg (down) and the normal N from the floor (up). The scale measures <strong>N</strong>, not the weight.'),()=>{lift(3,0);arrow([8,5.2],[8,7.2],C.ally,3,'N',14,0);arrow([8,4.2],[8,2.4],C.en,3,'mg',20,0)}],
  [L('Newton 2, cu sus pozitiv: \\(N-mg=ma\\), deci \\(N=m(g+a)\\). Accelerare în sus (a > 0): te simți mai greu. Accelerare în jos: \\(N=m(g-|a|)\\), te simți mai ușor.','Newton 2 with up positive: \\(N-mg=ma\\), so \\(N=m(g+a)\\). Accelerating up (a > 0): you feel heavier. Accelerating down: \\(N=m(g-|a|)\\), you feel lighter.'),()=>{lift(4,1,'N = m(g + a)')}],
  [L('Cântarul afișează „masa” \\(\\frac{N}{g}\\). Exemplu: 70 kg, a = 2 m/s² în sus dă N = 70 · 11.81 = 826.7 N, iar cântarul arată 84.27 kg.','The scale displays the “mass” \\(\\frac{N}{g}\\). Example: 70 kg, a = 2 m/s² upward gives N = 70 · 11.81 = 826.7 N, and the scale shows 84.27 kg.'),()=>{lift(4,1,'84.27 kg')}]],
 gen(l){const m=R(50,100),a=pick([1,1.5,2,2.5,3,4]),up=l===0?1:l===1?-1:pick([1,-1]),N=m*(G9+up*a),ap=N/G9;
  return{q:`Passenger <b>${m} kg</b>, lift accelerating <b>${up>0?'upward':'downward'}</b> at <b>${a} m/s²</b>, g = 9.81. `+(l<2?'Normal force N from the floor?':'What does the scale display (in kg)?'),f:[[l<2?'N (newtons)':'reading (kg)',l<2?N:ap,l<2?0.1:0.02]],
   draw(w){lift(4,up,w?(l<2?fmt(w[0],1)+' N':fmt(w[0],2)+' kg'):'?')},
   fire(w){const t=l<2?N:ap,ok=Math.abs(w[0]-t)<=(l<2?0.1:0.02);return ok?'Scale UI correct.':(Math.abs(w[0]-(l<2?m*G9:m))<0.2?'That is the reading at rest. The lift is accelerating.':'Check the sign: up → g + a, down → g − a.')},
   hint:l<2?'N = m (g ± a).':'N = m (g ± a), then N / g.',
   sol:`\\(N=${m}(9.81${up>0?'+':'-'}${a})\\approx${fmt(N,4)}\\) N`+(l===2?`, \\(\\frac{N}{g}\\approx${fmt(ap,4)}\\) kg`:'')}}},
{id:'8.3',ch:8,name:'Tow cable',tag:'Force components',lv:2,
 brief:L('Tancul tractează o ladă cu un cablu înclinat. Doar o parte din forță trage înainte, iar restul ridică puțin lada.','The tank tows a crate with an angled cable. Only part of the force pulls forward; the rest lifts the crate slightly.'),
 learn:[
  [L('Descompui forța din cablu: \\(F_x=F\\cos\\theta\\) (înainte), \\(F_y=F\\sin\\theta\\) (în sus). Pe sol fără frecare: \\(a_x=\\frac{F\\cos\\theta}{m}\\).','Split the cable force: \\(F_x=F\\cos\\theta\\) (forward), \\(F_y=F\\sin\\theta\\) (up). On frictionless ground: \\(a_x=\\frac{F\\cos\\theta}{m}\\).'),()=>{ground(3);crate([4,3]);tank([12,3.6],180,'',0.1);ln([4.4,3.4],[11.3,5.4],C.mute,2);arrow([4.4,3.4],[4.4+3*Math.cos(16*D),3.4+3*Math.sin(16*D)],C.you,3,'F',0,-12);arrow([4.4,3.4],[7.3,3.4],C.ally,3,'F cos θ',0,22)}],
  [L('Pe verticală nu e mișcare: \\(N+F\\sin\\theta-mg=0\\), deci \\(N=mg-F\\sin\\theta\\). Exemplu din curs: 10 kg tras cu 40 N sub 30° dă \\(a_x\\) = 3.46 m/s² și N = 98 − 20 = 78 N.','There is no vertical motion: \\(N+F\\sin\\theta-mg=0\\), so \\(N=mg-F\\sin\\theta\\). Course example: 10 kg pulled with 40 N at 30° gives \\(a_x\\) = 3.46 m/s² and N = 98 − 20 = 78 N.'),()=>{ground(3);crate([5,3]);arrow([5,3.9],[5,6],C.ally,3,'N',12,0);arrow([5,3.4],[5,1.6],C.en,3,'mg',20,0);arrow([5.4,3.4],[5.4+2.6*Math.cos(30*D),3.4+2.6*Math.sin(30*D)],C.you,3,'F',0,-10)}]],
 gen(l){const m=R(10,60),F=R(40,300),th=R(10,45),ax=F*Math.cos(th*D)/m,N=m*G9-F*Math.sin(th*D);if(N<=0)return this.gen(l);
  return{q:`Crate <b>${m} kg</b>, cable force <b>F = ${F} N</b> at <b>θ = ${th}°</b> above horizontal, frictionless ground, g = 9.81. `+(l===0?'Horizontal acceleration aₓ?':'Normal force N?'),f:[[l===0?'aₓ (m/s²)':'N (newtons)',l===0?ax:N,l===0?0.01:0.05]],
   draw(w){ground(3);crate([4,3]);tank([12,3.6],180,'',0.1);ln([4.4,3.4],[4.4+7*Math.cos(th*D),3.4+7*Math.sin(th*D)],C.mute,2);arrow([4.4,3.4],[4.4+3*Math.cos(th*D),3.4+3*Math.sin(th*D)],C.you,3,'F',0,-12);lb([4.4,3.4],th+'°',C.mute,70,-2,'start',12);if(w)lb([8,8.5],(l?'N = ':'aₓ = ')+fmt(w[0],3),okv(w,[l?N:ax],l?0.051:0.011)?C.ok:C.you)},
   fire(w){const ok=Math.abs(w[0]-(l?N:ax))<=(l?0.05:0.01);return ok?'Tow physics verified.':(l&&Math.abs(w[0]-m*G9)<0.1?'That is mg. The cable lifts part of the weight.':'Not quite.')},
   hint:l===0?'aₓ = F cos θ / m.':'N = m g − F sin θ.',
   sol:l===0?`\\(a_x=\\frac{${F}\\cos${th}^\\circ}{${m}}\\approx${fmt(ax,4)}\\)`:`\\(N=${m}\\cdot9.81-${F}\\sin${th}^\\circ\\approx${fmt(N,4)}\\) N`}}}
);

/* ---- chapter 9: matrices ---- */
const h3=(M2,o=[8,5.2])=>[[M2[0][0],M2[0][1],o[0]],[M2[1][0],M2[1][1],o[1]],[0,0,1]];
const m2v=(M,v)=>[M[0][0]*v[0]+M[0][1]*v[1],M[1][0]*v[0]+M[1][1]*v[1]];
const det2=M=>M[0][0]*M[1][1]-M[0][1]*M[1][0];
const inv2=M=>{const d=det2(M);return[[M[1][1]/d,-M[0][1]/d],[-M[1][0]/d,M[0][0]/d]]};
const m22=(A,B)=>[[A[0][0]*B[0][0]+A[0][1]*B[1][0],A[0][0]*B[0][1]+A[0][1]*B[1][1]],[A[1][0]*B[0][0]+A[1][1]*B[1][0],A[1][0]*B[0][1]+A[1][1]*B[1][1]]];
function gridM(M2,o=[8,5.2],k=1){for(let i=-3;i<=3;i++){ln(add(o,mul(m2v(M2,[i,-3]),k)),add(o,mul(m2v(M2,[i,3]),k)),'rgba(143,180,227,0.18)',1);ln(add(o,mul(m2v(M2,[-3,i]),k)),add(o,mul(m2v(M2,[3,i]),k)),'rgba(143,180,227,0.18)',1)}}
function unitSq(M2,o,col,fill){el('polygon',{points:[[0,0],[1,0],[1,1],[0,1]].map(q=>P(add(o,m2v(M2,q)))).join(' '),fill:fill||'none',stroke:col,'stroke-width':2},LY)}
const rnd2=(lo=-3,hi=3)=>[[R(lo,hi),R(lo,hi)],[R(lo,hi),R(lo,hi)]];
TK.push(
{id:'9.1',ch:9,name:'Sprite transform',tag:'Matrix × vector',lv:3,
 brief:L('Sprite-ul navei e transformat de o matrice 2×2: o poate scala, roti sau deforma. Tu calculezi unde ajunge un vârf al lui.','The ship sprite is transformed by a 2×2 matrix that can scale, rotate or shear it. You compute where one of its vertices ends up.'),
 learn:[
  [L('Matrice × vector: fiecare <strong>rând</strong> face un dot product cu vectorul. \\(\\begin{bmatrix}a&b\\\\c&d\\end{bmatrix}\\begin{bmatrix}x\\\\y\\end{bmatrix}=\\begin{bmatrix}ax+by\\\\cx+dy\\end{bmatrix}\\).','Matrix × vector: each <strong>row</strong> dots with the vector. \\(\\begin{bmatrix}a&b\\\\c&d\\end{bmatrix}\\begin{bmatrix}x\\\\y\\end{bmatrix}=\\begin{bmatrix}ax+by\\\\cx+dy\\end{bmatrix}\\).'),()=>{const o=[8,5.2];gridM([[1,0],[0,1]]);shape(h3([[1.5,0],[0,1.5]]),SHIP,C.ally,'rgba(143,180,227,0.2)')}],
  [L('Trucul vizual: <strong>coloanele</strong> matricei sunt unde ajung vectorii (1, 0) și (0, 1). Restul grilei îi urmează. Aici \\(M=\\begin{bmatrix}2&1\\\\0&1\\end{bmatrix}\\): (1, 0) merge în (2, 0), (0, 1) merge în (1, 1), adică un shear.','The visual trick: the <strong>columns</strong> of the matrix are where (1, 0) and (0, 1) land. The rest of the grid follows. Here \\(M=\\begin{bmatrix}2&1\\\\0&1\\end{bmatrix}\\): (1, 0) goes to (2, 0), (0, 1) goes to (1, 1), which is a shear.'),()=>{const M2=[[2,1],[0,1]],o=[8,5.2];gridM(M2);unitSq(M2,o,C.you,'rgba(230,183,67,0.18)');arrow(o,add(o,[2,0]),C.en,3,'col 1',0,20);arrow(o,add(o,[1,1]),C.ok,3,'col 2',-10,-8)}],
  [L('Rotația cu θ e tot o matrice: \\(\\begin{bmatrix}\\cos\\theta&-\\sin\\theta\\\\\\sin\\theta&\\cos\\theta\\end{bmatrix}\\). Înmulțită cu (x, y), dă exact formula de rotație din ticket-ul 2.3.','A rotation by θ is also a matrix: \\(\\begin{bmatrix}\\cos\\theta&-\\sin\\theta\\\\\\sin\\theta&\\cos\\theta\\end{bmatrix}\\). Multiplied by (x, y) it gives exactly the rotation formula from ticket 2.3.'),()=>{const c=Math.cos(35*D),s=Math.sin(35*D),M2=[[c,-s],[s,c]];gridM(M2);shape(h3([[1.8*c,-1.8*s],[1.8*s,1.8*c]]),SHIP,C.ally,'rgba(143,180,227,0.2)')}]],
 gen(l){let M2,th;if(l===0){M2=[[pick([2,3,-1,0.5,-2]),0],[0,pick([2,1,-1,0.5,3])]]}else if(l===1){do{M2=rnd2(-2,2)}while(Math.abs(det2(M2))<1)}else{th=pick([20,35,50,70,110,140,200,250]);M2=[[Math.cos(th*D),-Math.sin(th*D)],[Math.sin(th*D),Math.cos(th*D)]]}
  let v;do{v=[R(-2,2),R(-2,2)]}while(!v[0]&&!v[1]);const w=m2v(M2,v);if(len(w)>4.2&&l<2)return this.gen(l);
  const Mt=l===2?bm([['\\cos'+th+'^\\circ','-\\sin'+th+'^\\circ'],['\\sin'+th+'^\\circ','\\cos'+th+'^\\circ']]):bm(M2);
  return{q:`Transform \\(M=${Mt}\\). Where does the vertex <b>v = (${v})</b> go?`,f:[['x′',w[0],0.01],['y′',w[1],0.01]],
   draw(u){const o=[8,5.2];gridM(M2);shape(h3(M2),SHIP,'rgba(143,180,227,0.45)','rgba(143,180,227,0.12)');dot(add(o,v),C.mute,5);lb(add(o,v),'v',C.mute,0,-10,'middle',12);if(u)marker(add(o,[u[0],u[1]]),okv(u,w,0.011)?C.ok:C.you)},
   fire(u){return okv(u,w,0.011)?'Vertex lands on the transformed sprite.':'Row × column: x′ = a·x + b·y, y′ = c·x + d·y.'},
   hint:'x′ = row 1 · v, y′ = row 2 · v.',
   sol:`\\(${bm(M2)}${bm([[v[0]],[v[1]]])}=${bm([[w[0]],[w[1]]])}\\)`}}},
{id:'9.2',ch:9,name:'Undo button',tag:'Determinant & inverse',lv:3,
 brief:L('Editorul de nivel are <strong>Undo</strong> pentru transformări. Ca să anulezi o matrice, îți trebuie inversa ei, care există doar dacă determinantul nu e 0.','The level editor has <strong>Undo</strong> for transforms. To undo a matrix you need its inverse, which only exists if the determinant is not 0.'),
 learn:[
  [L('\\(\\det\\begin{bmatrix}a&b\\\\c&d\\end{bmatrix}=ad-bc\\). Înțelesul geometric: <strong>de câte ori se mărește aria</strong>. Pătratul unitate devine un paralelogram de arie |det|; un det negativ înseamnă că forma a fost oglindită.','\\(\\det\\begin{bmatrix}a&b\\\\c&d\\end{bmatrix}=ad-bc\\). The geometric meaning: <strong>how much area gets scaled</strong>. The unit square becomes a parallelogram of area |det|; a negative det means the shape was mirrored.'),()=>{const M2=[[2,1],[0.5,1.5]],o=[8,5.2];gridM(M2);unitSq(M2,o,C.you,'rgba(230,183,67,0.2)');unitSq([[1,0],[0,1]],o,C.ally);lb([12.5,8.5],'det = 3 − 0.5 = 2.5',C.you)}],
  [L('det = 0 înseamnă că totul e strivit pe o linie, iar informația pierdută nu mai poate fi recuperată: matricea e <strong>singular</strong>, fără inversă.','det = 0 means everything is squashed onto a line, and the lost information cannot be recovered: the matrix is <strong>singular</strong>, with no inverse.'),()=>{const M2=[[2,1],[1,0.5]],o=[8,5.2];gridM(M2);unitSq(M2,o,C.en);lb([12.5,8.5],'det = 0',C.en)}],
  [L('Inversa 2×2: schimbi a cu d, pui minus la b și c, împarți la det: \\(M^{-1}=\\frac{1}{ad-bc}\\begin{bmatrix}d&-b\\\\-c&a\\end{bmatrix}\\). Undo: dacă \\(w=Mv\\), atunci \\(v=M^{-1}w\\).','The 2×2 inverse: swap a and d, negate b and c, divide by det: \\(M^{-1}=\\frac{1}{ad-bc}\\begin{bmatrix}d&-b\\\\-c&a\\end{bmatrix}\\). Undo: if \\(w=Mv\\), then \\(v=M^{-1}w\\).'),()=>{const M2=[[2,1],[0.5,1.5]],o=[8,5.2];gridM([[1,0],[0,1]]);shape(h3(M2),SHIP,'rgba(143,180,227,0.35)');shape(h3([[1,0],[0,1]]),SHIP,C.ok,'rgba(143,214,166,0.2)');lb([12.5,8.5],'M⁻¹ M = I',C.ok)}]],
 gen(l){let M2;do{M2=rnd2(-3,3)}while(Math.abs(det2(M2))<1||(l===0&&Math.abs(det2(M2))>9));const d=det2(M2),Mi=inv2(M2);let v,w;do{v=[R(-2,2),R(-2,2)];w=m2v(M2,v)}while(len(w)>4||(!v[0]&&!v[1]));
  return{q:`\\(M=${bm(M2)}\\). `+(l===0?'Determinant (area scale factor)?':l===1?'Inverse matrix M⁻¹ (entries a, b / c, d)?':`An object was moved to <b>w = (${w})</b> by M. Undo it: original position v = M⁻¹w?`),
   f:l===0?[['det',d,0.001]]:l===1?[['a',Mi[0][0],0.005],['b',Mi[0][1],0.005],['c',Mi[1][0],0.005],['d',Mi[1][1],0.005]]:[['x',v[0],0.01],['y',v[1],0.01]],
   draw(u){const o=[8,5.2];gridM(M2);unitSq([[1,0],[0,1]],o,C.mute);unitSq(M2,o,C.ally,'rgba(143,180,227,0.15)');
     if(!u){if(l===2)dot(add(o,w),C.ally,6);return}
     if(l===0)lb([13,8.6],'area × '+fmt(u[0],3),Math.abs(u[0]-d)<0.01?C.ok:C.you);
     if(l===1){const I=m22([[u[0],u[1]],[u[2],u[3]]],M2);unitSq(I,o,okv([u[0],u[1],u[2],u[3]],[Mi[0][0],Mi[0][1],Mi[1][0],Mi[1][1]],0.006)?C.ok:C.you)}
     if(l===2){dot(add(o,w),C.ally,6);marker(add(o,[u[0],u[1]]),okv(u,v,0.011)?C.ok:C.you)}},
   fire(u){const ok=l===0?Math.abs(u[0]-d)<=0.001:l===1?okv(u,[Mi[0][0],Mi[0][1],Mi[1][0],Mi[1][1]],0.005):okv(u,v,0.01);if(l===1&&!ok)return 'M⁻¹·M should give the unit square back (gold). It does not yet.';return ok?(l===1?'M⁻¹·M = I: the unit square is back.':'Undo works.'):(l===0?'ad − bc (main diagonal minus the other one).':'Compute M⁻¹ first, then multiply it by w.')},
   hint:l===0?'ad − bc.':l===1?'(1/det)·[[d, −b], [−c, a]].':'v = M⁻¹ w.',
   sol:`\\(\\det M=${d}\\)`+(l>0?`, \\(M^{-1}=\\frac1{${d}}${bm([[M2[1][1],-M2[0][1]],[-M2[1][0],M2[0][0]]])}\\)`:'')+(l===2?`, \\(v=M^{-1}w=(${v})\\)`:'')}}},
{id:'9.3',ch:9,name:'Combo moves',tag:'Matrix product',lv:2,
 brief:L('Două transformări la rând se pot comprima într-o singură matrice, ca motorul să facă o singură înmulțire pe vârf. Dar <strong>ordinea contează</strong>.','Two transforms in a row can be baked into one matrix, so the engine does a single multiplication per vertex. But <strong>order matters</strong>.'),
 learn:[
  [L('Produsul: elementul (i, j) din AB = <strong>rândul i</strong> din A · <strong>coloana j</strong> din B.','The product: entry (i, j) of AB = <strong>row i</strong> of A · <strong>column j</strong> of B.'),()=>{lb([8,7],'(AB)ᵢⱼ = row i of A · column j of B',C.you);lb([8,5],'[1 2] · [5 7]ᵀ = 1·5 + 2·7 = 19',C.ally)}],
  [L('În column formalism, matricea din <strong>dreapta</strong> se aplică <strong>prima</strong>: \\(BA\\,v=B(Av)\\). „Întâi A, apoi B” înseamnă deci BA. Și în general \\(AB\\neq BA\\).','In column formalism the <strong>rightmost</strong> matrix acts <strong>first</strong>: \\(BA\\,v=B(Av)\\). So “first A, then B” means BA. And in general \\(AB\\neq BA\\).'),()=>{const S2=[[2,0],[0,1]],c=Math.cos(90*D),s=Math.sin(90*D),R2=[[c,-s],[s,c]];shape(h3(m22(R2,S2),[4.5,5.2]),SHIP,C.ok,'rgba(143,214,166,0.18)');shape(h3(m22(S2,R2),[11.5,5.2]),SHIP,C.en,'rgba(232,147,127,0.18)');lb([4.5,8.6],'R·S',C.ok);lb([11.5,8.6],'S·R',C.en)}]],
 gen(l){let A,B;do{A=rnd2(-2,3);B=rnd2(-2,3)}while(JSON.stringify(m22(A,B))===JSON.stringify(m22(B,A))||Math.abs(det2(A))<1||Math.abs(det2(B))<1);const Pm=l===0?m22(A,B):m22(B,A);
  return{q:`\\(A=${bm(A)},\\;B=${bm(B)}\\). `+(l===0?'Compute the product <b>AB</b>.':'One matrix that does <b>first A, then B</b> (column formalism)?'),f:[['a',Pm[0][0],0.001],['b',Pm[0][1],0.001],['c',Pm[1][0],0.001],['d',Pm[1][1],0.001]],
   draw(u){const o=[8,5.2];shape(h3(Pm,o),SHIP,'rgba(143,180,227,0.35)','rgba(143,180,227,0.1)');if(u){const U2=[[u[0],u[1]],[u[2],u[3]]];shape(h3(U2,o),SHIP,okv(u,[Pm[0][0],Pm[0][1],Pm[1][0],Pm[1][1]],0.002)?C.ok:C.you)}},
   fire(u){const ok=okv(u,[Pm[0][0],Pm[0][1],Pm[1][0],Pm[1][1]],0.001);if(ok)return 'Combined matrix matches.';const W=l===0?m22(B,A):m22(A,B);return okv(u,[W[0][0],W[0][1],W[1][0],W[1][1]],0.001)?'Right numbers, wrong order: that is the other product.':'Row of the left matrix · column of the right one.'},
   hint:l===0?'Row i of A · column j of B.':'First A, then B → B·A.',
   sol:`\\(${l===0?'AB':'BA'}=${bm(Pm)}\\)`}}}
);

/* ---- chapter 10: TRS ---- */
const m3s=M=>bm(M.map(r=>r.map(x=>Math.abs(x)<1e-12?0:x)));
TK.push(
{id:'10.1',ch:10,name:'Spawn transform',tag:'M = T·R·S',lv:3,
 brief:L('Fiecare obiect din scenă are un Transform: <strong>scale</strong>, <strong>rotation</strong>, <strong>translation</strong>. Motorul le comprimă într-o singură matrice 3×3 (coordonate omogene).','Every object in the scene has a Transform: <strong>scale</strong>, <strong>rotation</strong>, <strong>translation</strong>. The engine bakes them into a single 3×3 matrix (homogeneous coordinates).'),
 learn:[
  [L('Coordonate omogene: punctul (x, y) devine coloana (x, y, 1). Așa și translația devine o înmulțire: \\(T=\\begin{bmatrix}1&0&t_x\\\\0&1&t_y\\\\0&0&1\\end{bmatrix}\\).','Homogeneous coordinates: the point (x, y) becomes the column (x, y, 1). That way a translation is also a multiplication: \\(T=\\begin{bmatrix}1&0&t_x\\\\0&1&t_y\\\\0&0&1\\end{bmatrix}\\).'),()=>{axes([2,2]);shape(mT(2,2),SHIP,C.mute);arrow([2,2],[9,6],C.you,2,'T(7, 4)',0,-12);shape(mT(9,6),SHIP,C.ally,'rgba(143,180,227,0.2)')}],
  [L('<strong>TRS</strong>: \\(M=T\\,R\\,S\\). Se aplică de la dreapta la stânga: întâi scalezi (în jurul originii), apoi rotești, apoi muți. Rezultatul: \\(M=\\begin{bmatrix}s\\cos\\theta&-s\\sin\\theta&t_x\\\\s\\sin\\theta&s\\cos\\theta&t_y\\\\0&0&1\\end{bmatrix}\\).','<strong>TRS</strong>: \\(M=T\\,R\\,S\\). It applies right to left: first scale (about the origin), then rotate, then move. The result: \\(M=\\begin{bmatrix}s\\cos\\theta&-s\\sin\\theta&t_x\\\\s\\sin\\theta&s\\cos\\theta&t_y\\\\0&0&1\\end{bmatrix}\\).'),()=>{axes([2,2]);const o=mT(2,2);shape(o,SHIP,C.mute);shape(mm(o,mS(2)),SHIP,'rgba(143,180,227,0.4)');shape(mm(o,mm(mR(60),mS(2))),SHIP,'rgba(230,183,67,0.5)');shape(mm(mT(10,4),mm(mR(60),mS(2))),SHIP,C.ok,'rgba(143,214,166,0.2)');lb([2,3.6],'S',C.ally);lb([2.6,4.6],'R',C.you,-18);lb([10,6.6],'T',C.ok)}],
  [L('<strong>Pivot</strong>: ca să rotești în jurul unui punct C, nu al originii: \\(T(C)\\,R(\\theta)\\,T(-C)\\). Muți C în origine, rotești, îl pui înapoi.','<strong>Pivot</strong>: to rotate about a point C instead of the origin: \\(T(C)\\,R(\\theta)\\,T(-C)\\). Move C to the origin, rotate, put it back.'),()=>{const Cc=[8,5];dot(Cc,C.you,6);lb(Cc,'C',C.you,0,-12);const M0=mT(11,5);shape(M0,SHIP,C.mute);shape(mm(mm(mT(8,5),mm(mR(90),mT(-8,-5))),M0),SHIP,C.ok,'rgba(143,214,166,0.2)');arcA(Cc,3,0,90,C.you)}]],
 gen(l){const s=pick([0.5,1.5,2,3]),th=pick([30,45,60,90,120,135,150,-45,-90]),t=[R(2,13),R(3,8)],M=mm(mT(...t),mm(mR(th),mS(s)));const p=[pick([1,-1,2]),pick([0,1,-1])],w=mp(M,p);if(w[0]<0.5||w[0]>15.5||w[1]<1.8||w[1]>9.4)return this.gen(l);
  const Cc=[R(3,12),R(3,7)],Mp=mm(mT(...Cc),mm(mR(th),mT(-Cc[0],-Cc[1])));
  return{q:l===0?`Object with <b>s = ${s}</b>, <b>θ = ${th}°</b>, <b>t = (${t})</b>, M = T·R·S. Where does its local point <b>p = (${p})</b> go in the world?`:l===1?`Build M = T·R·S for <b>s = ${s}</b>, <b>θ = ${th}°</b>, <b>t = (${t})</b>. Give the top two rows.`:`Pivot rotation about <b>C = (${Cc})</b> by <b>θ = ${th}°</b>: M = T(C)·R(θ)·T(−C). Its rotation block is just R(θ); what is its <b>translation column</b> (tₓ, t_y)?`,
   f:l===0?[['x',w[0],0.01],['y',w[1],0.01]]:l===1?[['m11',M[0][0],0.005],['m12',M[0][1],0.005],['m13',M[0][2],0.005],['m21',M[1][0],0.005],['m22',M[1][1],0.005],['m23',M[1][2],0.005]]:[['tₓ',Mp[0][2],0.01],['t_y',Mp[1][2],0.01]],
   draw(u){if(l===2){dot(Cc,C.you,6);lb(Cc,'C',C.you,0,-12);const B0=mT(Cc[0]+2.5,Cc[1]);shape(B0,SHIP,C.mute);shape(mm(Mp,B0),SHIP,'rgba(143,214,166,0.35)');
       if(u){const U3=[[Mp[0][0],Mp[0][1],u[0]],[Mp[1][0],Mp[1][1],u[1]],[0,0,1]];shape(mm(U3,B0),SHIP,okv(u,[Mp[0][2],Mp[1][2]],0.011)?C.ok:C.you,'rgba(230,183,67,0.12)')}return}
     shape(M,SHIP,'rgba(143,214,166,0.4)','rgba(143,214,166,0.1)');dot(mp(M,[0,0]),C.mute,4);
     if(l===0){dot(mp(M,p),'rgba(143,214,166,0.6)',4);if(u)marker([u[0],u[1]],okv(u,w,0.011)?C.ok:C.you)}
     else if(u){const U3=[[u[0],u[1],u[2]],[u[3],u[4],u[5]],[0,0,1]];shape(U3,SHIP,okv(u,[M[0][0],M[0][1],M[0][2],M[1][0],M[1][1],M[1][2]],0.006)?C.ok:C.you,'rgba(230,183,67,0.12)')}},
   fire(u){const ok=l===0?okv(u,w,0.01):l===1?okv(u,[M[0][0],M[0][1],M[0][2],M[1][0],M[1][1],M[1][2]],0.005):okv(u,[Mp[0][2],Mp[1][2]],0.01);
     if(ok)return 'Transform matches: the object spawns in place.';if(l===0){const wr=mp(mm(mS(s),mm(mR(th),mT(...t))),p);if(okv(u,wr,0.02))return 'You applied T first. TRS works right to left: S, then R, then T.'}return l===2?'Translation column = C − R(θ)·C.':'Not quite: compare your shape (gold) with the target (green).'},
   hint:l===0?'Scale p, rotate it, then add t.':l===1?'[s cos θ, −s sin θ, tₓ] and [s sin θ, s cos θ, t_y].':'Multiply it out: the last column is C − R(θ)·C.',
   sol:l===2?`\\(C-R(\\theta)C=(${Cc})-(${fmt(rot(Cc,th)[0],4)},\\,${fmt(rot(Cc,th)[1],4)})=(${fmt(Mp[0][2],4)},\\,${fmt(Mp[1][2],4)})\\)`:`\\(M=${m3s(M)}\\)`+(l===0?`, \\(M${bm([[p[0]],[p[1]],[1]])}=(${fmt(w[0],4)},\\,${fmt(w[1],4)})\\)`:'')}}},
{id:'10.2',ch:10,name:'Save file decoder',tag:'Analyze a TRS matrix',lv:2,
 brief:L('Save-ul jocului stochează doar matricea fiecărui obiect. Inspectorul trebuie să afișeze din nou <strong>position</strong>, <strong>rotation</strong> și <strong>scale</strong>.','The save file only stores each object’s matrix. The inspector has to show <strong>position</strong>, <strong>rotation</strong> and <strong>scale</strong> again.'),
 learn:[
  [L('Translația o citești direct: e <strong>ultima coloană</strong> \\((m_{13},m_{23})\\).','You read the translation directly: it is the <strong>last column</strong> \\((m_{13},m_{23})\\).'),()=>{const M=mm(mT(10,5),mm(mR(40),mS(2)));shape(M,SHIP,C.ok,'rgba(143,214,166,0.2)');axes([0.5,1.6]);ln([0.5,5],[10,5],C.you,1,'4 4');ln([10,1.6],[10,5],C.you,1,'4 4');lb([10,5],'t = (10, 5)',C.you,0,-34)}],
  [L('Prima coloană e \\((s\\cos\\theta,\\;s\\sin\\theta)\\), adică vectorul (1, 0) scalat și rotit. Deci \\(s=\\sqrt{m_{11}^2+m_{21}^2}\\) și \\(\\theta=\\text{atan2}(m_{21},m_{11})\\).','The first column is \\((s\\cos\\theta,\\;s\\sin\\theta)\\), the vector (1, 0) scaled and rotated. So \\(s=\\sqrt{m_{11}^2+m_{21}^2}\\) and \\(\\theta=\\text{atan2}(m_{21},m_{11})\\).'),()=>{const o=[8,4];arrow(o,add(o,[2*Math.cos(40*D),2*Math.sin(40*D)]),C.you,3,'(s cos θ, s sin θ)',60,0);ln(o,add(o,[3,0]),C.mute,1);arcA(o,1,0,40,C.ally);lb([9.4,4.4],'θ',C.ally)}]],
 gen(l){const s=pick([0.5,1.5,2,2.5,3]),th=R(-170,170),t=[R(2,13),R(3,8)],M=mm(mT(...t),mm(mR(th),mS(s))),r4=x=>Math.round(x*1e4)/1e4,Mr=M.map(r=>r.map(r4));
  return{q:`Saved matrix \\(M=${bm(Mr)}\\) (TRS, uniform scale). `+(l===0?'Position t?':'Scale s, and rotation θ in degrees?'),f:l===0?[['tₓ',t[0],0.01],['t_y',t[1],0.01]]:[['s',s,0.01],['θ (°)',th,0.1]],mod:0,
   draw(u){shape(M,SHIP,'rgba(143,214,166,0.4)','rgba(143,214,166,0.1)');if(!u)return;const G=l===0?mm(mT(u[0],u[1]),mm(mR(th),mS(s))):mm(mT(...t),mm(mR(u[1]),mS(u[0])));shape(G,SHIP,(l===0?okv(u,t,0.011):Math.abs(u[0]-s)<0.011&&Math.abs(((u[1]-th)%360+540)%360-180)<0.11)?C.ok:C.you)},
   fire(u){const ok=l===0?okv(u,t,0.01):Math.abs(u[0]-s)<=0.01&&Math.abs(((u[1]-th)%360+540)%360-180)<=0.1;return ok?'Inspector values decoded.':(l===1&&Math.abs(Math.abs(((u[1]-th)%360+540)%360-180)-180)<1?'Exactly 180° off: use atan2, not plain arctan.':'Re-check: t = last column; s and θ come from the first column.')},
   hint:l===0?'The last column.':'s = √(m11² + m21²), θ = atan2(m21, m11).',
   sol:l===0?`\\(t=(${t})\\)`:`\\(s=\\sqrt{${fmt(Mr[0][0],4)}^2+${fmt(Mr[1][0],4)}^2}\\approx${s},\\;\\theta=\\text{atan2}(${fmt(Mr[1][0],4)},${fmt(Mr[0][0],4)})\\approx${th}^\\circ\\)`}}}
);

/* ---- chapter 11: scene graphs ---- */
function hullAt(M,col=C.ally,fill='rgba(143,180,227,0.15)'){shape(M,[[-1,-0.7],[1,-0.7],[1,0.7],[-1,0.7]],col,fill)}
function droneAt(p,col=C.you){asc(p,['x x','(o)','x x'],col,11)}
TK.push(
{id:'11.1',ch:11,name:'Turret hierarchy',tag:'Embedding chain',lv:3,
 brief:L('Tancul e un <strong>scene graph</strong>: hull → turret → barrel. Fiecare piesă își știe doar poziția față de <strong>părinte</strong>. Tu calculezi unde e vârful țevii în lume.','The tank is a <strong>scene graph</strong>: hull → turret → barrel. Each part only knows its position relative to its <strong>parent</strong>. You compute where the barrel tip is in the world.'),
 learn:[
  [L('Object tree: World → Hull → Turret → Barrel tip. Fiecare săgeată e o <strong>embedding transformation</strong> E, care duce copilul din spațiul lui în spațiul părintelui.','Object tree: World → Hull → Turret → Barrel tip. Each arrow is an <strong>embedding transformation</strong> E that takes the child from its own space into its parent’s space.'),()=>{[['World',[8,8.6]],['Hull',[8,6.6]],['Turret',[8,4.6]],['Barrel tip',[8,2.6]]].forEach(([n,p],i)=>{el('rect',{x:X(p[0])-60,y:Y(p[1])-16,width:120,height:32,rx:16,fill:'rgba(143,180,227,0.12)',stroke:C.ally},LY);lb(p,n,C.ink,0,5,'middle',14);if(i)arrow([8,p[1]+1.6],[8,p[1]+0.45],C.you,2)});lb([9.5,7.6],'E_hull = T(H)·R(φ)',C.you,0,0,'start',13);lb([9.5,5.6],'E_turret = T(m, 0)·R(ψ)',C.you,0,0,'start',13);lb([9.5,3.6],'tip = (ℓ, 0, 1)',C.you,0,0,'start',13)}],
  [L('În lume: \\(W=E_{hull}\\,E_{turret}\\), rădăcina în stânga. Vârful țevii: \\(W\\,(\\ell,0,1)^T\\). Practic: rotești offset-urile cu unghiurile acumulate și le aduni la poziția hull-ului.','In the world: \\(W=E_{hull}\\,E_{turret}\\), the root on the left. The barrel tip: \\(W\\,(\\ell,0,1)^T\\). In practice: rotate the offsets by the accumulated angles and add them to the hull position.'),()=>{const Eh=mm(mT(6,4),mR(30)),Et=mm(Eh,mm(mT(0.4,0),mR(40)));hullAt(Eh);ln(mp(Et,[0,0]),mp(Et,[2.4,0]),'#dbe7f5',6);dot(mp(Et,[0,0]),C.ally,10);marker(mp(Et,[2.4,0]));lb(mp(Et,[2.4,0]),'tip',C.you,12,-10,'start',13)}],
  [L('Unghiul total al țevii în lume e \\(\\varphi+\\psi\\): rotațiile de pe lanț se adună. Exact așa calculează Unity <code>localToWorldMatrix</code>.','The barrel’s total world angle is \\(\\varphi+\\psi\\): rotations along the chain add up. That is exactly how Unity computes <code>localToWorldMatrix</code>.'),()=>{const Eh=mm(mT(6,4),mR(30)),Et=mm(Eh,mm(mT(0.4,0),mR(40)));hullAt(Eh);ln(mp(Et,[0,0]),mp(Et,[2.4,0]),'#dbe7f5',6);ln([6.4,4.2],[11,4.2],C.mute,1,'4 4');arcA(mp(Et,[0,0]),1.6,0,70,C.you);lb([8.2,5.4],'φ + ψ = 70°',C.you,0,0,'start',13)}]],
 gen(l){const H=[R(4,11),R(3,7)],ph=l===0?pick([0,90,180,-90]):R(-170,170),m=pick([0.3,0.5,-0.4]),ps=R(-90,90),Lb=pick([1.5,2,2.5]);
  const Eh=mm(mT(...H),mR(ph)),Et=mm(Eh,mm(mT(m,0),mR(ps))),piv=mp(Et,[0,0]),tip=mp(Et,[Lb,0]),wa=((ph+ps)%360+540)%360-180;
  return{q:`Hull at <b>H = (${H})</b>, heading <b>φ = ${ph}°</b>. Turret mounted at <b>(${m}, 0)</b> in hull space, rotated <b>ψ = ${ps}°</b>. Barrel length <b>ℓ = ${Lb}</b>. `+(l===0?'World position of the turret pivot?':l===1?'World position of the barrel tip?':'World angle of the barrel (in (−180°, 180°]), and the tip position?'),
   f:l===0?[['x',piv[0],0.01],['y',piv[1],0.01]]:l===1?[['x',tip[0],0.01],['y',tip[1],0.01]]:[['angle (°)',wa,0.1],['x',tip[0],0.01],['y',tip[1],0.01]],mod:0,
   draw(u){hullAt(Eh);ln(piv,tip,'rgba(219,231,245,0.5)',6);dot(piv,C.ally,9);if(!u)return;const pt=l===2?[u[1],u[2]]:[u[0],u[1]],tg=l===0?piv:tip;marker(pt,okv(pt,tg,0.011)?C.ok:C.you)},
   fire(u){const pt=l===2?[u[1],u[2]]:[u[0],u[1]],tg=l===0?piv:tip,ok=okv(pt,tg,0.01)&&(l<2||Math.abs(((u[0]-wa)%360+540)%360-180)<=0.1);if(ok&&l)shot(tip,edge(tip,ph+ps),C.ok);return ok?'Tip position verified: shells spawn in the right place.':'Chain: H + R(φ)·[(m, 0) + R(ψ)·(ℓ, 0)].'},
   hint:l===0?'H + R(φ)·(m, 0).':'H + R(φ)·(m, 0) + R(φ + ψ)·(ℓ, 0).',
   sol:`\\(\\text{pivot}=H+R(${ph}^\\circ)(${m},0)\\approx${vt(piv)}\\)`+(l?`, \\(\\text{tip}=\\text{pivot}+R(${ph+ps}^\\circ)(${Lb},0)\\approx${vt(tip)}\\)`:'')+(l===2?`, angle \\(=${wa}^\\circ\\)`:'')}}},
{id:'11.2',ch:11,name:'Escort drone',tag:'Orbiting',lv:3,
 brief:L('O dronă de escortă orbitează în jurul tancului, iar un micro-bot orbitează drona, ca o lună în jurul unei planete. Asta e exact <strong>solar system</strong>-ul din curs.','An escort drone orbits the tank, and a micro-bot orbits the drone, like a moon around a planet. This is exactly the <strong>solar system</strong> from the course.'),
 learn:[
  [L('Orbiting: \\(E=R(\\alpha)\\,T(d,0)\\). Întâi muți drona la distanța d, <strong>apoi</strong> rotești tot în jurul părintelui. E invers față de TRS și de aceea se numește orbit.','Orbiting: \\(E=R(\\alpha)\\,T(d,0)\\). First move the drone out to distance d, <strong>then</strong> rotate everything about the parent. It is the reverse of TRS, which is why it is called orbit.'),()=>{tank([8,5],0,'',0.3);ring([8,5],3,C.mute,'5 6');droneAt([11,5],C.mute);droneAt([8+3*Math.cos(60*D),5+3*Math.sin(60*D)]);arcA([8,5],3,0,60,C.you);lb([10.4,6.6],'α',C.you)}],
  [L('Cu tancul în P: \\(W_{drone}=T(P)\\,R(\\alpha)\\,T(d,0)\\), deci poziția e \\(P+(d\\cos\\alpha,\\;d\\sin\\alpha)\\). Lună: \\(W_{bot}=W_{drone}\\,R(\\beta)\\,T(d_2,0)\\). Unghiul botului în lume e \\(\\alpha+\\beta\\).','With the tank at P: \\(W_{drone}=T(P)\\,R(\\alpha)\\,T(d,0)\\), so the position is \\(P+(d\\cos\\alpha,\\;d\\sin\\alpha)\\). Moon: \\(W_{bot}=W_{drone}\\,R(\\beta)\\,T(d_2,0)\\). The bot’s world angle is \\(\\alpha+\\beta\\).'),()=>{tank([7,4.5],0,'',0.3);const Dp=[7+3*Math.cos(50*D),4.5+3*Math.sin(50*D)];ring([7,4.5],3,C.mute,'5 6');droneAt(Dp);ring(Dp,1.2,C.mute,'3 5');const Bp=add(Dp,[1.2*Math.cos(140*D),1.2*Math.sin(140*D)]);dot(Bp,C.en,5);lb(Bp,'bot',C.en,-8,-8,'end',12)}],
  [L('Când tancul se mișcă: \\(P(t)=P_0+\\vec v\\,t\\), iar unghiul crește cu viteza unghiulară ω: \\(\\alpha(t)=\\alpha_0+\\omega t\\). Ierarhia se ocupă de restul: drona vine cu tancul.','When the tank moves: \\(P(t)=P_0+\\vec v\\,t\\), and the angle grows with the angular speed ω: \\(\\alpha(t)=\\alpha_0+\\omega t\\). The hierarchy takes care of the rest: the drone travels with the tank.'),()=>{[[3,4],[7,5],[11,6]].forEach((p,i)=>{tank(p,0,'',0.2);droneAt([p[0]+2*Math.cos((30+60*i)*D),p[1]+2*Math.sin((30+60*i)*D)],i===2?C.you:C.mute)});arrow([3,2.3],[11,4.3],C.ally,2,'v t',0,18)}]],
 gen(l){const P0=[R(4,10),R(4,6)],a=R(0,359),d=pick([2,2.5,3]),b=R(0,359),d2=pick([0.8,1,1.2]),v=[pick([0.5,1,-0.5]),pick([0,0.5,-0.5])],w=pick([20,30,45,60]),t=pick([1,2,3]);
  const Pt=l===2?add(P0,mul(v,t)):P0,al=l===2?a+w*t:a,Dw=add(Pt,[d*Math.cos(al*D),d*Math.sin(al*D)]),Bw=add(Dw,[d2*Math.cos((al+b)*D),d2*Math.sin((al+b)*D)]);
  return{q:l===0?`Tank at <b>P = (${P0})</b>. Drone orbits at <b>d = ${d}</b>, angle <b>α = ${a}°</b>. Drone world position?`:l===1?`Tank at <b>P = (${P0})</b>, drone at <b>d = ${d}</b>, <b>α = ${a}°</b>. The bot orbits the drone at <b>d₂ = ${d2}</b>, <b>β = ${b}°</b> (relative to the drone). Bot world position?`:`At t = 0: tank at <b>P₀ = (${P0})</b>, velocity <b>v = (${v})</b> units/s; drone at <b>d = ${d}</b>, <b>α₀ = ${a}°</b>, spinning <b>ω = ${w}°/s</b>. Drone world position at <b>t = ${t} s</b>?`,
   f:l===1?[['x',Bw[0],0.01],['y',Bw[1],0.01]]:[['x',Dw[0],0.01],['y',Dw[1],0.01]],
   draw(u){if(l===2){tank(P0,0,'',0.2);ln(P0,Pt,C.mute,1,'4 4')}tank(Pt,0,'',0.3);ring(Pt,d,C.mute,'5 6');if(l===1){droneAt(Dw,C.ally);ring(Dw,d2,C.mute,'3 5')}if(u)(l===1?marker:droneAt)([u[0],u[1]],okv(u,l===1?Bw:Dw,0.011)?C.ok:C.you)},
   fire(u){const tg=l===1?Bw:Dw,ok=okv(u,tg,0.01);if(ok)return 'Escort is exactly where the hierarchy puts it.';if(l===1&&okv(u,add(Dw,[d2*Math.cos(b*D),d2*Math.sin(b*D)]),0.02))return 'β is relative to the drone: the bot’s world angle is α + β.';return 'Off by '+fmt(Math.hypot(u[0]-tg[0],u[1]-tg[1]))+' units.'},
   hint:l===0?'P + (d cos α, d sin α).':l===1?'Drone first, then + (d₂ cos(α + β), d₂ sin(α + β)).':'P(t) = P₀ + v t, α(t) = α₀ + ω t, then P(t) + (d cos α(t), d sin α(t)).',
   sol:(l===2?`\\(P(${t})=${vt(Pt)},\\;\\alpha=${al}^\\circ\\), `:'')+`drone \\(\\approx${vt(Dw)}\\)`+(l===1?`, bot \\(=\\text{drone}+${d2}(\\cos${a+b}^\\circ,\\sin${a+b}^\\circ)\\approx${vt(Bw)}\\)`:'')}}}
);

/* ---- chapter 12: view transformation (camera window / game window) ---- */
const GW=[[0,0],[3,0],[3,2],[0,2]];
function camWin(F,col=C.you,lab){el('polygon',{points:GW.map(q=>P(mp(F,q))).join(' '),fill:'rgba(255,176,0,0.06)',stroke:col,'stroke-width':2,'stroke-dasharray':'8 5'},LY);dot(mp(F,[0,0]),col,4);if(lab)lb(mp(F,[0,0]),lab,col,-6,16,'end',12)}
function screenBox(pts,okp){/* little game-window inset, bottom-right */const O=[11.3,0.3],k=1.1;el('rect',{x:X(O[0]),y:Y(O[1]+2*k),width:3*k*U,height:2*k*U,fill:'#001020',stroke:C.ink,'stroke-width':1.5},LY);lb([O[0],O[1]+2*k],'GAME WINDOW',C.mute,0,-4,'start',10);
  (pts||[]).forEach(([p,c])=>{if(p[0]>=0&&p[0]<=3&&p[1]>=0&&p[1]<=2)dot([O[0]+p[0]*k,O[1]+p[1]*k],c,5)});if(okp)dot([O[0]+okp[0]*k,O[1]+okp[1]*k],C.ok,4)}
const Fcam=(c,th,s)=>mm(mT(...c),mm(mR(th),mS(s)));
const Vpt=(c,th,s,p)=>mul(rot(sub(p,c),-th),1/s);
TK.push(
{id:'12.1',ch:12,name:'Spy camera window',tag:'Camera transformation F',lv:3,
 brief:L('Avanpostul primește o <strong>cameră spion</strong>. Ce vede ea apare pe monitorul tău (game window, 3 × 2, fix). În lume, camera are un <strong>camera window</strong> pe care îl muți, îl rotești și îl scalezi. Tu calculezi unde sunt colțurile lui.','The outpost gets a <strong>spy camera</strong>. What it sees shows up on your monitor (the game window, 3 × 2, fixed). In the world, the camera has a <strong>camera window</strong> that you move, rotate and scale. You compute where its corners are.'),
 learn:[
  [L('Game window: dreptunghiul fix 3 × 2 cu colțul în origine (la curs e 300 × 200). Camera window e același dreptunghi, dus în lume de \\(F=T(\\vec c)\\,R(\\theta)\\,S(s)\\). Colțul A ajunge exact în \\(\\vec c\\).','Game window: the fixed 3 × 2 rectangle with its corner at the origin (300 × 200 in the course). The camera window is the same rectangle, taken into the world by \\(F=T(\\vec c)\\,R(\\theta)\\,S(s)\\). Corner A lands exactly on \\(\\vec c\\).'),()=>{camWin(mT(2,2),C.mute,'game window');camWin(Fcam([8,3],25,1),C.you,'c');lb([9.5,6.3],'F = T(c)·R(θ)·S(s)',C.you,0,0,'start',13);arcA([8,3],1.2,0,25,C.you)}],
  [L('Un colț oarecare: \\(F\\,(x,y,1)^T=\\vec c+s\\,R(\\theta)(x,y)\\). Întâi scalezi colțul, apoi îl rotești, apoi îl muți în c. Exact TRS-ul din lecția 10.','Any corner: \\(F\\,(x,y,1)^T=\\vec c+s\\,R(\\theta)(x,y)\\). First scale the corner, then rotate it, then move it to c. Exactly the TRS of lesson 10.'),()=>{const F=Fcam([6,3],30,1.3);camWin(F);const B=mp(F,[3,0]),Cc=mp(F,[3,2]);marker(B);marker(Cc);lb(B,"B′",C.you,10,10,'start',13);lb(Cc,"C′",C.you,10,-6,'start',13)}],
  [L('s &gt; 1 face fereastra mai mare: vezi mai mult din lume (zoom out). s &lt; 1 o face mai mică: zoom in.','s &gt; 1 makes the window bigger: you see more of the world (zoom out). s &lt; 1 makes it smaller: zoom in.'),()=>{camWin(Fcam([3,2],0,0.7),C.ok,'s = 0.7');camWin(Fcam([8,2],0,1.6),C.you,'s = 1.6')}]],
 gen(l){const c=[R(3,8),R(2,4)],th=l===0?0:pick([20,30,45,60,90,-30]),s=l<2?1:pick([0.5,1.5,2]),F=Fcam(c,th,s),k=pick([[3,0],[3,2],[0,2]]),Wk=mp(F,k),nm={'3,0':'B','3,2':'C','0,2':'D'}[k.join()];
  return{q:`Camera at <b>c = (${c})</b>, rotated <b>θ = ${th}°</b>, scale <b>s = ${s}</b>. Game window corners A(0,0), B(3,0), C(3,2), D(0,2). World position of <b>${nm}′</b>?`,
   f:[['x',Wk[0],0.01],['y',Wk[1],0.01]],
   draw(u){dot(c,C.you,6);lb(c,'c',C.you,-8,16,'end',13);if(!u)return;marker([u[0],u[1]],okv(u,Wk,0.011)?C.ok:C.you);if(okv(u,Wk,0.011))camWin(F)},
   fire(u){if(okv(u,Wk,0.01))return 'Camera window placed: '+nm+'′ = c + s·R(θ)·'+nm+'.';if(okv(u,add(c,k),0.02))return 'You only translated: scale and rotate the corner first.';return 'F·('+k+', 1) = c + '+s+'·R('+th+'°)·('+k+').'},
   hint:nm+'′ = c + s·R(θ)·('+k+').',
   sol:`\\(${nm}'=(${c})+${s}\\,R(${th}^\\circ)(${k})\\approx${vt(Wk)}\\)`}}},
{id:'12.2',ch:12,name:'Monitor readout',tag:'View transformation V = F⁻¹',lv:3,
 brief:L('Un inamic intră în camera window. Unde apare pe <strong>monitor</strong>? Pentru asta ai nevoie de drumul invers: <strong>view transformation</strong> \\(V=F^{-1}\\), din lume în game window.','An enemy walks into the camera window. Where does it show up on the <strong>monitor</strong>? For that you need the way back: the <strong>view transformation</strong> \\(V=F^{-1}\\), from the world into the game window.'),
 learn:[
  [L('\\(V=F^{-1}=S(\\tfrac1s)\\,R(-\\theta)\\,T(-\\vec c)\\): ordinea se inversează și fiecare piesă se inversează. Pe ecran: \\(\\vec p\\,\'=\\tfrac1s R(-\\theta)(\\vec p-\\vec c)\\).','\\(V=F^{-1}=S(\\tfrac1s)\\,R(-\\theta)\\,T(-\\vec c)\\): the order reverses and every piece is inverted. On screen: \\(\\vec p\\,\'=\\tfrac1s R(-\\theta)(\\vec p-\\vec c)\\).'),()=>{const c=[6,3],F=Fcam(c,30,1);camWin(F,C.you,'c');const e=[8,5];enemy(e,true);arrow(c,e,C.mute,1.5,'p − c');screenBox([[Vpt(c,30,1,e),C.en]])}],
  [L('Pașii: scazi camera (\\(\\vec p-\\vec c\\)), rotești cu −θ, împarți la s. Dacă rezultatul e între (0,0) și (3,2), inamicul e pe ecran.','The steps: subtract the camera (\\(\\vec p-\\vec c\\)), rotate by −θ, divide by s. If the result is between (0,0) and (3,2), the enemy is on screen.'),()=>{const c=[5,2.5],F=Fcam(c,0,1.5);camWin(F,C.you,'c');enemy([7,4],true);enemy([12,7],true);screenBox([[Vpt(c,0,1.5,[7,4]),C.en],[Vpt(c,0,1.5,[12,7]),C.en]]);lb([12,7],'off-screen',C.mute,0,-22,'middle',11)}],
  [L('Fără scalare, a treia coloană a lui V este \\((-\\hat v_1\\cdot\\vec c,\\,-\\hat v_2\\cdot\\vec c)\\), nu \\((-c_1,-c_2)\\): translația se face înainte de rotație. Asta e Q10 din demo-ul de teorie.','Without scaling, the third column of V is \\((-\\hat v_1\\cdot\\vec c,\\,-\\hat v_2\\cdot\\vec c)\\), not \\((-c_1,-c_2)\\): the translation comes before the rotation. That is Q10 of the theory demo.'),()=>{const c=[6,3];camWin(Fcam(c,35,1),C.you,'c');arrow(c,add(c,[2*Math.cos(35*D),2*Math.sin(35*D)]),C.ally,2,'v̂₁');arrow(c,add(c,[-2*Math.sin(35*D),2*Math.cos(35*D)]),C.ally,2,'v̂₂')}]],
 gen(l){const c=[R(3,7),R(2,4)],th=l===0?0:pick([30,45,60,90,-45]),s=l<2?1:pick([0.5,1.5,2]),F=Fcam(c,th,s),loc=[0.4+Math.random()*2.2,0.3+Math.random()*1.4].map(x=>Math.round(x*10)/10),e=mp(F,loc).map(x=>Math.round(x*100)/100),sp=Vpt(c,th,s,e);
  return{q:`Camera at <b>c = (${c})</b>, <b>θ = ${th}°</b>, <b>s = ${s}</b>. An enemy stands at <b>(${e})</b> in the world. Where does it appear in the game window?`,
   f:[['x′',sp[0],0.01],['y′',sp[1],0.01]],
   draw(u){camWin(F,C.you,'c');enemy(e,true);screenBox(u?[[[u[0],u[1]],okv(u,sp,0.011)?C.ok:C.you]]:[])},
   fire(u){if(okv(u,sp,0.01))return 'On the monitor at ('+fmt(sp[0])+', '+fmt(sp[1])+'). The spy feed works.';const w=sub(e,c);if(okv(u,w,0.02))return 'You subtracted the camera, but still need R(−θ) and 1/s.';if(okv(u,mul(rot(w,th),1/s),0.02))return 'Rotate by −θ, not +θ: V undoes the camera.';return 'V·p = (1/s)·R(−θ)·(p − c).'},
   hint:'p − c = ('+fmt(e[0]-c[0])+', '+fmt(e[1]-c[1])+'), then R(−θ), then ÷ s.',
   sol:`\\(\\tfrac1{${s}}R(${-th}^\\circ)\\big((${e})-(${c})\\big)\\approx${vt(sp)}\\)`}}},
{id:'12.3',ch:12,name:'Lock on target',tag:'Zoom and centring',lv:3,
 brief:L('Ca să urmărești un inamic, camera trebuie să-l țină în <strong>centrul</strong> monitorului, eventual cu <strong>zoom</strong>. Calculezi unde trebuie pusă camera.','To track an enemy, the camera has to keep it in the <strong>centre</strong> of the monitor, maybe with <strong>zoom</strong>. You compute where to put the camera.'),
 learn:[
  [L('Centrul game window-ului e (1.5, 1). Vrei \\(V\\vec p=(1.5,1)\\), deci \\(\\vec p=F(1.5,1)=\\vec c+s\\,R(\\theta)(1.5,1)\\) și de aici \\(\\vec c=\\vec p-s\\,R(\\theta)(1.5,1)\\).','The centre of the game window is (1.5, 1). You want \\(V\\vec p=(1.5,1)\\), so \\(\\vec p=F(1.5,1)=\\vec c+s\\,R(\\theta)(1.5,1)\\) and therefore \\(\\vec c=\\vec p-s\\,R(\\theta)(1.5,1)\\).'),()=>{const e=[9,5],c=sub(e,[1.5,1]);camWin(Fcam(c,0,1),C.you,'c');enemy(e,true);screenBox([[[1.5,1],C.en]])}],
  [L('Zoom: s &lt; 1 face fereastra mai mică, deci totul apare de 1/s ori mai mare. Un obiect de lățime w are pe ecran lățimea w/s.','Zoom: s &lt; 1 makes the window smaller, so everything looks 1/s times bigger. An object of width w has width w/s on screen.'),()=>{const e=[8,5];camWin(Fcam(sub(e,[0.75,0.5]),0,0.5),C.ok,'s = 0.5');camWin(Fcam(sub(e,[3,2]),0,2),C.you,'s = 2');enemy(e,true)}]],
 gen(l){const e=[R(5,11),R(3,7)],th=l<2?0:pick([30,90,-45]),s=l===0?1:pick([0.5,2,1.5]),w=pick([0.5,1,1.5]),c=sub(e,mul(rot([1.5,1],th),s));
  return{q:(l===0?`Enemy at <b>(${e})</b>. No rotation, no zoom (s = 1). Where must the camera c be so the enemy sits in the centre (1.5, 1) of the monitor?`:l===1?`Enemy at <b>(${e})</b>, <b>${w}</b> wide. Zoom <b>s = ${s}</b>, no rotation. Camera position c to centre it, and its width on the monitor?`:`Enemy at <b>(${e})</b>. Camera rotated <b>θ = ${th}°</b>, <b>s = ${s}</b>. Camera position c that centres the enemy?`),
   f:l===1?[['c₁',c[0],0.01],['c₂',c[1],0.01],['width on screen',w/s,0.01]]:[['c₁',c[0],0.01],['c₂',c[1],0.01]],
   draw(u){enemy(e,true);if(!u)return;const ok=okv([u[0],u[1]],c,0.011);camWin(Fcam([u[0],u[1]],th,s),ok?C.ok:C.you,'c');screenBox([[Vpt([u[0],u[1]],th,s,e),C.en]],[1.5,1])},
   fire(u){const ok=okv([u[0],u[1]],c,0.01)&&(l!==1||Math.abs(u[2]-w/s)<=0.01);if(ok)return 'Target locked in the centre of the monitor.';if(l===1&&okv([u[0],u[1]],c,0.01))return 'Camera right. Width on screen = w / s.';return 'c = p − s·R(θ)·(1.5, 1).'},
   hint:'c = p − s·R(θ)·(1.5, 1)'+(l===1?'; width = w / s.':'.'),
   sol:`\\(\\vec c=(${e})-${s}\\,R(${th}^\\circ)(1.5,1)\\approx${vt(c)}\\)`+(l===1?`, width \\(=${w}/${s}=${fmt(w/s)}\\)`:'')}}}
);

/* ================= PLAYTEST: the outpost, played with the mechanics you shipped =================
   Every shipped ticket unlocks one operation (a button). Each operation does exactly what its ticket's
   brief said, with the same formula, and the log shows the numbers. Enemies hide in the fog. */
const FOGX=9.5,BASE=[3,3],DEPOT=[1.5,8.7],TWA=[1,2],TWB=[15,2],OUTPOST=[12.5,5.8],SPAWNPAD=[12,7.9],BLDG=[2.3,6.9],DECAL=[7.6,9];
const PL={r:1.6,w:1.4,c:5.5,x:15.3,h:6.2,lx:14.4};
const G={T:BASE.slice(),hull:0,tur:0,E:[],sel:-1,ammo:6,mis:2,score:0,log:[],tried:{},tasks:[],wrecks:[],MF:null,mfNext:0,radarUntil:0,droneRel:[2.2,0],drone:null,sun:40,deco:[[1,0],[0,1]],decoHist:[],save:null,camOn:false,cam:null,sneak:false,zapAt:0,misAt:0,truck:false,busy:{},tPrev:0,scout:null,spy:{c:[10.6,3.2],th:0,s:1},spyFeed:0};
const hasT=id=>{const t=TK.find(x=>x.id===id);return!!t&&shipped(t)};
const tnow=()=>performance.now()/1000;
const SPD=motion?1:0.12;
const inFog=p=>p[0]>FOGX;
const visE=e=>e.alive&&(!inFog(e.p)||e.rev>tnow());
const unit=v=>{const l=len(v)||1;return[v[0]/l,v[1]/l]};
const ang=v=>Math.atan2(v[1],v[0])/D;
const wrap=a=>((a%360)+540)%360-180;
function rndPos(fog){let p,k=0;do{p=fog?[10.2+Math.random()*4.6,2.6+Math.random()*6.4]:[5.6+Math.random()*3.6,2.6+Math.random()*6.2];k++}while(k<50&&(len(sub(p,G.T))<3.5||G.E.some(e=>e.alive&&len(sub(e.p,p))<1.2)));return p}
function spawnE(p,fog){const q=p||rndPos(fog);G.E.push({p:q,f:unit(sub(G.T,q)),rev:0,alive:true})}
function anyReveal(){return hasT('1.3')||hasT('2.2')||hasT('2.3')}
function initOps(){if(G.E.length)return;spawnE([8,6.6],false);spawnE(null,true);spawnE(null,true);G.mfNext=tnow()+3}
function target(){const s=G.E[G.sel];if(s&&visE(s))return s;const v=G.E.filter(visE).sort((a,b)=>len(sub(a.p,G.T))-len(sub(b.p,G.T)));return v[0]||null}
function say(t,c){G.log.unshift(t);G.log=G.log.slice(0,8);hud(t,c);const lg=$('opslog');if(lg)lg.innerHTML=G.log.map((l,i)=>'<div style="opacity:'+(1-i*0.1)+'">'+l+'</div>').join('');stats()}
function tried(k){G.tried[k]=1;stats()}
function stats(){const s=$('opstats');if(!s)return;const vis=G.E.filter(visE).length,hid=G.E.filter(e=>e.alive&&!visE(e)).length,av=OPS.filter(o=>hasT(o[0])).length,tr=Object.keys(G.tried).length;
  s.innerHTML='<b>'+L('Scor','Score')+': '+G.score+'</b> · '+L('obuze','shells')+': '+G.ammo+(hasT('4.2')?' · '+L('rachete','missiles')+': '+G.mis:'')+' · '+L('inamici văzuți','enemies seen')+': '+vis+' · '+L('în ceață','in the fog')+': '+hid+'<br>'+L('Operațiuni încercate','Operations tried')+': '+tr+' / '+av+(tr>=av&&av>0?' ★':'')}
function task(dur,step,end){G.tasks.push({t0:tnow(),dur:Math.max(0.05,dur*SPD),step,end})}
function busy(k,secs){if(G.busy[k]&&G.busy[k]>tnow()){say(L('Încă în desfășurare…','Still running…'));return true}G.busy[k]=tnow()+secs*SPD;return false}
function kill(e,how,bonus){if(!e.alive)return;e.alive=false;G.wrecks.push(e.p.slice());G.score+=1+(bonus||0);const p=e.p;task(0.6,k=>{const[x,y]=P(p);const t=el('text',{x,y:y+5,fill:C.ok,'font-size':14+k*16,'text-anchor':'middle',opacity:1-k*0.7},LY);t.textContent='*BOOM*'});
  setTimeout(()=>{const fog=anyReveal()&&Math.random()<0.6;spawnE(null,fog);say(fog?L('Un inamic nou s-a mișcat în ceață.','A new enemy moved into the fog.'):L('Un inamic nou a apărut.','A new enemy showed up.'));},2500)}
function tip(){const a=G.tur*D,h=G.hull*D;if(hasT('11.1')){const piv=add(G.T,[0.2*Math.cos(h),0.2*Math.sin(h)]);return add(piv,[1.1*Math.cos(a),1.1*Math.sin(a)])}return hasT('2.1')?add(G.T,[1.1*Math.cos(a),1.1*Math.sin(a)]):G.T.slice()}
function turnTo(th,done){const a0=G.tur,d=wrap(th-a0);task(Math.min(0.6,Math.abs(d)/300+0.1),k=>{G.tur=a0+d*k},()=>{G.tur=th;done&&done()})}
function shell(from,to,done,c=C.you){task(Math.max(0.25,len(sub(to,from))/14),k=>{const p=add(from,mul(sub(to,from),k));asc(p,['o'],c,13)},done)}

/* ---------------- operations ---------------- */
const OPS=[
['1.1',L('Range finder: distanța','Range finder: distance'),()=>{const e=target();if(!e)return say(L('Nu vezi niciun inamic. Caută-l în ceață cu turnurile sau radarul.','No enemy in sight. Find one in the fog with the towers or the radar.'));
  const d=sub(e.p,G.T),r=len(d);tried('1.1');task(2.5,()=>{ring(G.T,r,'rgba(255,176,0,0.7)','5 5');ln(G.T,[e.p[0],G.T[1]],C.ally,1,'3 4');ln([e.p[0],G.T[1]],e.p,C.ally,1,'3 4')});
  say('Radar: Δx = '+fmt(d[0])+', Δy = '+fmt(d[1])+' → d = √('+fmt(d[0])+'² + '+fmt(d[1])+'²) = '+fmt(r)+L(' · încărcătura e setată',' · charge set'))}],
['1.2',L('Ochește și trage','Aim & fire'),()=>{const e=target();if(!e)return say(L('Nicio țintă vizibilă. Inamicii din ceață trebuie localizați întâi (1.3, 2.2, 2.3).','No visible target. Enemies in the fog must be located first (1.3, 2.2, 2.3).'));
  if(G.ammo<=0)return say(L('Fără obuze. Trimite camionul (1.4) sau lasă o ladă pe rampă (8.1).','Out of shells. Send the supply truck (1.4) or drop a crate down the ramp (8.1).'),'miss');
  if(busy('fire',1.2))return;tried('1.2');G.ammo--;const d=sub(e.p,G.T),dist=len(d),trueA=ang(d),th=hasT('2.4')?trueA:Math.atan(d[1]/d[0])/D,aimOK=Math.abs(wrap(th-trueA))<0.5,charge=hasT('1.1')?dist:dist*(0.55+Math.random()*0.9),chOK=Math.abs(charge-dist)<0.35;
  turnTo(th,()=>{const s=tip(),end=add(G.T,[charge*Math.cos(th*D),charge*Math.sin(th*D)]);shell(s,end,()=>{
    if(aimOK&&chOK){const b=G.sneak?1:0;G.sneak=false;kill(e,'shell',b);say('HIT · θ = '+fmt(th,1)+'° · d = '+fmt(dist)+(b?L(' · atac din umbră +1',' · sneak attack +1'):'')+(hasT('2.1')?'':L(' · (obuzul a pornit din centrul tancului: livrează 2.1)',' · (the shell started at the tank centre: ship 2.1)')),'hit')}
    else{G.wrecks.length;task(0.5,k=>asc(end,['*fzz*'],C.en,13));say(!aimOK?L('RATAT: arctan simplu întoarce turela în partea greșită pentru inamicii din stânga. Livrează 2.4 (atan2).','MISS: plain arctan points the turret the wrong way for enemies on the left. Ship 2.4 (atan2).'):L('RATAT: fără range finder încărcătura a fost ghicită. Livrează 1.1.','MISS: without the range finder the charge was a guess. Ship 1.1.'),'miss')}})})}],
['1.3',L('Turnurile: triangulează inamicul din ceață','Towers: triangulate a hidden enemy'),()=>{const e=G.E.find(x=>x.alive&&inFog(x.p)&&x.rev<tnow());if(!e)return say(L('Turnurile nu văd nimic nou în ceață.','The towers see nothing new in the fog.'));
  if(busy('tw',2))return;tried('1.3');const AB=len(sub(TWB,TWA)),al=ang(sub(e.p,TWA)),be=180-ang(sub(e.p,TWB)),ga=180-al-be,AE=AB*Math.sin(be*D)/Math.sin(ga*D),pos=add(TWA,[AE*Math.cos(al*D),AE*Math.sin(al*D)]);
  task(1.6,k=>{ln(TWA,add(TWA,mul(unit(sub(e.p,TWA)),AE*k)),C.ally,1.5,'4 4');ln(TWB,add(TWB,mul(unit(sub(e.p,TWB)),len(sub(e.p,TWB))*k)),C.ally,1.5,'4 4');arcA(TWA,1.2,0,al,C.you);arcA(TWB,1.2,180-be,180,C.you)},()=>{e.rev=tnow()+25;G.sel=G.E.indexOf(e)});
  say(L('Turnuri: α = ','Towers: α = ')+fmt(al,1)+'°, β = '+fmt(be,1)+'°, AB = '+fmt(AB)+' → AE = AB·sin β / sin γ = '+fmt(AE)+' → '+L('inamic la ','enemy at ')+'('+fmt(pos[0])+', '+fmt(pos[1])+L('). Marcat 25 s: trage!','). Marked for 25 s: fire!'),'hit')}],
['1.4',L('Trimite camionul la depozit','Send the supply truck to the depot'),()=>{if(G.truck)return say(L('Camionul e deja pe drum.','The truck is already on the road.'));tried('1.4');G.truck=true;
  const K=[3.4,6.3],crater=Math.random()<0.7,Q=crater?add(mul(add(K,DEPOT),0.5),[1.2,0.6]):null,path=crater?[G.T.slice(),K,Q,DEPOT]:[G.T.slice(),K,DEPOT],radio=4.8;
  const segs=[];let tot=0;for(let i=1;i<path.length;i++){const l=len(sub(path[i],path[i-1]));segs.push(l);tot+=l}
  const lc=(i)=>{const L1=len(sub(path[i],G.T)),L2=len(sub(path[i+1],path[i])),v1=sub(G.T,path[i]),v2=sub(path[i+1],path[i]),gam=Math.acos(dt(v1,v2)/len(v1)/len(v2))/D,d=Math.sqrt(L1*L1+L2*L2-2*L1*L2*Math.cos(gam*D));return{L1,L2,gam,d}};
  const reports=[];for(let i=1;i<path.length-1;i++){const r=lc(i);reports.push(r)}
  if(crater)say(L('Crater pe drum! Camionul ocolește.','Crater on the road! The truck takes a detour.'));
  let said=0;task(tot/2.2,k=>{let s=k*tot,i=0;while(i<segs.length-1&&s>segs[i]){s-=segs[i];i++}const p=add(path[i],mul(sub(path[i+1],path[i]),Math.min(1,s/segs[i])));
      if(crater){asc(mul(add(K,DEPOT),0.5),['(@)'],C.en,12)}for(let j=1;j<path.length;j++)ln(path[j-1],path[j],'rgba(255,176,0,0.3)',1,'2 4');asc(p,['[TRK]'],C.you,11);
      if(i>said&&reports[i-1]){said=i;const r=reports[i-1];say(L('Viraj: ','Turn: ')+'d = √('+fmt(r.L1)+'² + '+fmt(r.L2)+'² − 2·'+fmt(r.L1)+'·'+fmt(r.L2)+'·cos '+fmt(r.gam,1)+'°) = '+fmt(r.d)+(r.d>radio?L(' · în afara razei radio ('+radio+')!',' · out of radio range ('+radio+')!'):L(' · radio OK',' · radio OK')),r.d>radio?'miss':'')}},
    ()=>{G.truck=false;G.ammo+=4;G.score++;say(L('Camionul a ajuns la depozit: +4 obuze.','The truck reached the depot: +4 shells.'),'hit')})}],
['1.5',L('Inspectează câmpul minat','Survey the minefield'),()=>{const M=G.MF;if(!M){const w=Math.max(0,G.mfNext-tnow());return say(L('Niciun câmp minat acum. Următorul apare în ','No minefield right now. The next one appears in ')+fmt(w,0)+' s.')}
  if(M.done)return;tried('1.5');const area=0.5*M.a*M.b*Math.sin(M.g*D),n=Math.max(1,Math.round(area/0.7));M.done=true;M.mines=[];
  for(let i=0;i<n;i++){let u=Math.random(),v=Math.random();if(u+v>1){u=1-u;v=1-v}M.mines.push(add(M.Cp,add(mul(sub(M.A,M.Cp),u),mul(sub(M.B,M.Cp),v))))}
  say(L('Ingineri: aria = ½·a·b·sin γ = ½·','Engineers: area = ½·a·b·sin γ = ½·')+fmt(M.a)+'·'+fmt(M.b)+'·sin '+fmt(M.g,0)+'° = '+fmt(area)+L(' → ~1 mină / 0.7 → ',' → ~1 mine per 0.7 → ')+n+L(' mine. Se curăță…',' mines. Clearing…'),'hit');
  task(3,k=>{M.mines.forEach((m,i)=>asc(m,['x'],i/M.mines.length<k?C.ok:C.en,13))},()=>{G.MF=null;G.mfNext=tnow()+9*SPD;G.score++;say(L('Câmp curățat. Altul apare în curând.','Field cleared. Another one will appear soon.'))})}],
['2.1',L('Arată vârful țevii','Show the barrel tip'),()=>{tried('2.1');const t=tip();task(2,()=>{marker(t,C.you)});say(L('Vârf: ','Tip: ')+'C + r·(cos θ, sin θ) = ('+fmt(G.T[0])+', '+fmt(G.T[1])+') + 1.1·(cos '+fmt(G.tur,1)+'°, sin '+fmt(G.tur,1)+'°) = ('+fmt(t[0])+', '+fmt(t[1])+L('). Obuzele pornesc de aici.','). Shells spawn here.'))}],
['2.2',L('Calibrează radarul','Calibrate the radar'),()=>{tried('2.2');const ex={30:['√3/2','1/2'],45:['√2/2','√2/2'],60:['1/2','√3/2'],120:['−1/2','√3/2'],135:['−√2/2','√2/2'],150:['−√3/2','1/2'],210:['−√3/2','−1/2'],225:['−√2/2','−√2/2'],240:['−1/2','−√3/2'],300:['1/2','−√3/2'],315:['√2/2','−√2/2'],330:['√3/2','−1/2']};
  const a=pick(Object.keys(ex));G.radarUntil=tnow()+25*SPD/SPD;say(L('Calibrare la ','Calibrated at ')+a+'°: cos = '+ex[a][0]+', sin = '+ex[a][1]+L(' (valori exacte). Radarul mătură 25 s și prinde inamicii din ceață pe o rază de 7.',' (exact values). The radar sweeps for 25 s and pings enemies in the fog within range 7.'),'hit')}],
['2.3',L('Drona de pază: rotește patrula','Guard drone: rotate the patrol'),()=>{if(busy('dr',1.3))return;tried('2.3');const b=pick([45,60,90,120]),o=G.droneRel.slice(),n=rot(o,b);
  task(1.2,k=>{G.droneRel=rot(o,b*k)},()=>{G.droneRel=n;const w=add(OUTPOST,n);const f=G.E.filter(e=>e.alive&&inFog(e.p)&&len(sub(e.p,w))<3.2);f.forEach(e=>e.rev=tnow()+20);
    say(L('Rotație cu β = ','Rotate by β = ')+b+'°: ('+fmt(o[0])+', '+fmt(o[1])+') → (x cos β − y sin β, x sin β + y cos β) = ('+fmt(n[0])+', '+fmt(n[1])+')'+(f.length?L(' · drona a văzut ',' · the drone spotted ')+f.length+L(' inamic(i)!',' enemy(ies)!'):L(' · nimic în jur',' · nothing around')),f.length?'hit':'')})}],
['3.1',L('Platforma: arată funcția','Platform: show its function'),()=>{tried('3.1');const t=tnow(),y=PL.r*Math.sin(PL.w*t)+PL.c;say('y(t) = '+PL.r+'·sin('+PL.w+'·t) + '+PL.c+L(' · acum y = ',' · now y = ')+fmt(y)+' · T = 2π/ω = '+fmt(2*Math.PI/PL.w)+' s')}],
['3.2',L('Cercetașul sare pe platformă','Scout: jump onto the platform'),()=>{if(!hasT('3.1'))return say(L('Nu există platformă încă (3.1).','There is no platform yet (3.1).'));if(busy('jump',4))return;tried('3.2');
  const t0=tnow(),k=(PL.h-PL.c)/PL.r,u1=Math.asin(k);
  const base=Math.floor(PL.w*t0/(2*Math.PI))*2*Math.PI;let tj=Infinity;for(let n=0;n<3;n++)[u1,Math.PI-u1].forEach(u=>{const t=(u+base+2*Math.PI*n)/PL.w;if(t>t0+0.05&&t<tj)tj=t});
  const wait=(tj-t0);say(L('arcsin((h − c)/r) = arcsin(','arcsin((h − c)/r) = arcsin(')+fmt(k,3)+') → '+L('sare peste ','jumps in ')+fmt(wait)+' s');
  G.scout='wait';task(wait/SPD,()=>{},()=>{G.scout='on';G.score++;say(L('Aterizare perfectă pe platformă!','Perfect landing on the platform!'),'hit');setTimeout(()=>G.scout=null,2500)})}],
['4.1',L('Trimite cercetașul pe waypoints','Send the scout along waypoints'),()=>{if(busy('wp',4))return;tried('4.1');const vs=[[R(1,3),R(1,2)],[R(-1,2),R(1,2)],[R(-2,1),R(-1,1)]],pts=[G.T.slice()];vs.forEach(v=>pts.push(add(pts[pts.length-1],v)));const E=pts[3];
  say(L('Ordine: ','Orders: ')+vs.map(v=>'('+v+')').join(' + ')+' → '+L('final','final')+' = S + Σ = ('+fmt(E[0])+', '+fmt(E[1])+')');
  task(3,k=>{for(let i=1;i<4;i++)arrow(pts[i-1],pts[i],'rgba(0,255,255,0.5)',1.5);marker(E,C.you);const s=k*3,i=Math.min(2,Math.floor(s));asc(add(pts[i],mul(vs[i],Math.min(1,s-i))),['S'],C.ally,14)},()=>{G.score++;say(L('Cercetașul a ajuns exact pe marker.','The scout landed exactly on the marker.'),'hit')})}],
['4.2',L('Lansează racheta homing','Launch a homing missile'),()=>{const e=target();if(!e)return say(L('Nicio țintă vizibilă pentru rachetă.','No visible target for the missile.'));if(G.mis<=0)return say(L('Fără rachete. Se reîncarcă una la 25 s.','No missiles left. One recharges every 25 s.'),'miss');
  tried('4.2');G.mis--;G.misAt=tnow();let p=tip(),last=tnow();const sp=5;task(6,()=>{const t=tnow(),dtt=(t-last)/SPD;last=t;if(!e.alive)return;const d=sub(e.p,p);if(len(d)<0.3){kill(e,'missile');p=[99,99];say(L('Racheta a lovit: v = ','Missile hit: v = ')+sp+' · d̂ ('+L('recalculat în fiecare frame','recomputed every frame')+')','hit');return}const v=mul(unit(d),sp);p=add(p,mul(v,Math.min(0.1,dtt)));if(p[0]<50)missile(p,ang(v),C.you)})}],
['4.3',L('Camera urmărește acțiunea (on/off)','Camera follows the action (on/off)'),()=>{tried('4.3');G.camOn=!G.camOn;say(G.camOn?L('Camera: Lerp(cam, mijloc, 0.08) în fiecare frame.','Camera: Lerp(cam, midpoint, 0.08) every frame.'):L('Camera oprită.','Camera off.'))}],
['5.1',L('Lovitură de mortier','Mortar strike'),()=>{const e=target();if(!e)return say(L('Mortierul are nevoie de o țintă vizibilă.','The mortar needs a visible target.'));if(G.ammo<=0)return say(L('Fără obuze.','Out of shells.'),'miss');
  const v0=10,d=len(sub(e.p,G.T)),Rm=v0*v0/G9;if(d>Rm)return say(L('Prea departe: bătaia maximă e v₀²/g = ','Too far: the maximum range is v₀²/g = ')+fmt(Rm)+', d = '+fmt(d),'miss');
  if(busy('mortar',3))return;tried('5.1');G.ammo--;const al=Math.asin(d*G9/v0/v0)/2/D,tf=2*v0*Math.sin(al*D)/G9,ym=(v0*Math.sin(al*D))**2/2/G9;
  say(L('sin 2α = d·g/v₀² → α = ','sin 2α = d·g/v₀² → α = ')+fmt(al,1)+'°, '+L('zbor','flight')+' '+fmt(tf)+' s, y_max = '+fmt(ym));
  const from=G.T.slice(),to=e.p.slice();task(Math.max(0.8,tf),k=>{const p=add(from,mul(sub(to,from),k)),h=4*ym*k*(1-k);asc(p,['·'],'rgba(255,176,0,0.5)',14);asc([p[0],p[1]+h*0.35],['o'],C.you,13+h*1.5)},()=>{if(e.alive){kill(e,'mortar');say(L('Mortierul a lovit.','Mortar hit.'),'hit')}})}],
['5.2',L('Test de frână la pod','Brake test at the bridge'),()=>{if(busy('brake',6)||G.truck)return;tried('5.2');const edgeX=9.2,v0=pick([3,3.5,4,4.5]),a=-3,stop=v0*v0/(-2*a),bx=edgeX-0.15-stop,x0=G.T[0],y=G.T[1],t1=(bx-x0)/v0,t2=-v0/a;
  say('Δx = −v₀²/(2a) = −'+v0+'²/(2·'+a+') = '+fmt(stop)+L(' → frânează la x = ',' → brake at x = ')+fmt(bx));
  task((t1+t2)*1.0,k=>{const t=k*(t1+t2);G.T=[t<t1?x0+v0*t:bx+v0*(t-t1)+0.5*a*(t-t1)**2,y]},()=>{G.score++;say(L('Oprit la ','Stopped at ')+fmt(edgeX-G.T[0])+L(' de margine. Înapoi la bază.',' from the edge. Back to base.'),'hit');const p=G.T.slice();task(1.2,k=>{G.T=add(p,mul(sub(BASE,p),k))},()=>{G.T=BASE.slice()})})}],
['6.1',L('Verifică stealth (conul gărzii)','Stealth check (guard cone)'),()=>{const e=target()||G.E.find(x=>x.alive);if(!e)return;tried('6.1');const dv=sub(G.T,e.p),phi=Math.acos(dt(e.f,dv)/len(e.f)/len(dv))/D;
  if(phi>35){G.sneak=true;say(L('φ = arccos(f·d/‖f‖‖d‖) = ','φ = arccos(f·d/‖f‖‖d‖) = ')+fmt(phi,1)+L('° > 35°: nu te vede. Următorul foc e atac din umbră (+1).','° > 35°: it cannot see you. Your next shot is a sneak attack (+1).'),'hit')}
  else{G.sneak=false;say('φ = '+fmt(phi,1)+L('° < 35°: TE VEDE! Așteaptă să se întoarcă.','° < 35°: SPOTTED! Wait for it to turn.'),'miss')}}],
['6.1',L('Așteaptă să se întoarcă garda','Wait for the guard to turn'),()=>{tried('6.1b');G.E.forEach(e=>{if(e.alive)e.f=rot(e.f,pick([-90,-60,60,90,180]))});say(L('Gărzile s-au întors.','The guards turned around.'))}],
['6.2',L('Ceasul +2 ore (soarele)','Clock +2 hours (the sun)'),()=>{tried('6.2');G.sun=G.sun>=150?20:G.sun+26;const l=[Math.cos(G.sun*D),Math.sin(G.sun*D)],bw=Math.max(0,dt([-1,0],l)),be=Math.max(0,dt([1,0],l)),br=Math.max(0,dt([0,1],l));
  say(L('Soare la ','Sun at ')+G.sun+'°: '+L('vest','west')+' n̂·l̂ = '+fmt(bw)+' · '+L('est','east')+' '+fmt(be)+' · '+L('acoperiș','roof')+' '+fmt(br))}],
['6.3',L('Ricoșeu din zid','Bank shot off the wall'),()=>{const e=target();if(!e)return say(L('Nicio țintă vizibilă.','No visible target.'));if(G.ammo<=0)return say(L('Fără obuze.','Out of shells.'),'miss');
  const wy=9.6,Mi=[e.p[0],2*wy-e.p[1]],t=(wy-G.T[1])/(Mi[1]-G.T[1]),Rp=[G.T[0]+(Mi[0]-G.T[0])*t,wy];if(!(Rp[0]>=4&&Rp[0]<=13))return say(L('Unghiul nu permite ricoșeul (punctul de pe zid iese din zid).','No bank shot possible from here (the bounce point is off the wall).'),'miss');
  if(busy('bank',2))return;tried('6.3');G.ammo--;const v=unit(sub(Rp,G.T)),n=[0,-1],r=sub(v,mul(n,2*dt(v,n)));
  say('r = v − 2(v·n̂)n̂ = ('+fmt(v[0])+', '+fmt(v[1])+') → ('+fmt(r[0])+', '+fmt(r[1])+')');shell(G.T,Rp,()=>shell(Rp,e.p,()=>{kill(e,'bank');say(L('Ricoșeu reușit!','Bank shot!'),'hit')}))}],
['7.1',L('Pas AI inamic (stânga/dreapta)','Enemy AI step (left/right)'),()=>{tried('7.1');const msg=[];G.E.forEach(e=>{if(!e.alive)return;const d=sub(G.T,e.p),z=e.f[0]*d[1]-e.f[1]*d[0];e.f=unit(rot(e.f,z>0?25:z<0?-25:0));e.p=add(e.p,mul(e.f,0.7));msg.push('z = '+fmt(z,1)+(z>0?' ⟲':' ⟳'))});
  const close=G.E.find(e=>e.alive&&len(sub(e.p,G.T))<2);if(close){G.score=Math.max(0,G.score-1);say(L('Un inamic a ajuns lângă tanc! −1','An enemy reached the tank! −1'),'miss')}else say(L('Inamicii virează spre tine: ','Enemies turn towards you: ')+msg.join(' · '))}],
['7.2',L('Scanează panta terenului','Scan the terrain slope'),()=>{tried('7.2');const A=[0,0,R(0,1)],B=[R(2,4),0,R(0,2)],Cc=[0,R(2,4),R(0,2)],n=cr3(sub3(B,A),sub3(Cc,A)),sl=Math.acos(Math.abs(n[2])/len3(n))/D;
  say('n = (B − A) × (C − A) = ('+n.join(', ')+L(') · pantă ',') · slope ')+fmt(sl,1)+'° → '+(sl<30?L('tancul poate urca','the tank can climb it'):L('prea abrupt pentru tanc','too steep for the tank')),sl<30?'hit':'miss')}],
['8.1',L('Lasă o ladă de muniție pe rampă','Drop an ammo crate down the ramp'),()=>{if(busy('ramp',3))return;tried('8.1');const th=pick([20,25,30,35]),Lr=3.2,a=G9*Math.sin(th*D),v=Math.sqrt(2*a*Lr),tt=Math.sqrt(2*Lr/a);
  say('a = g sin '+th+'° = '+fmt(a)+' · v = √(2aL) = '+fmt(v)+' m/s · t = '+fmt(tt)+' s');const A=[12.6,3.8],B=[10,2.3];task(tt*1.2,k=>{crate(add(A,mul(sub(B,A),k*k)),-30,'#FFB000',0.5)},()=>{G.ammo+=2;say(L('Lada a ajuns jos: +2 obuze.','The crate reached the bottom: +2 shells.'),'hit')})}],
['8.2',L('Urcă cu liftul (cântarul)','Ride the cargo lift (the scale)'),()=>{if(busy('lift',3.5))return;tried('8.2');const m=70,a=2;task(3.2,k=>{const ph=k<0.3?1:k<0.7?0:-1,N=m*(G9+ph*a),y=3.2+4.6*(k<0.3?0.5*(k/0.3)**2*0.3:k<0.7?0.15+(k-0.3)*1.75*0.4:1-0.5*((1-k)/0.3)**2*0.3);
    asc([0.7,Math.min(8,y)],['[=]'],C.ally,11);lb([1.1,Math.min(8,y)],fmt(N/G9,1)+' kg',ph>0?C.en:ph<0?C.ok:C.ink,4,4,'start',11)},()=>say(L('Cântarul: ','Scale: ')+'N = m(g ± a): '+fmt(m*(G9+a)/G9,1)+' kg ↑, '+m+' kg, '+fmt(m*(G9-a)/G9,1)+' kg ↓'))}],
['8.3',L('Tractează o epavă la bază','Tow a wreck back to base'),()=>{const w=G.wrecks.shift();if(!w)return say(L('Nu e nicio epavă. Distruge întâi un inamic.','No wrecks. Destroy an enemy first.'));tried('8.3');const F=300,th=25,m=80,ax=F*Math.cos(th*D)/m;
  say('aₓ = F cos θ / m = '+F+'·cos '+th+'° / '+m+' = '+fmt(ax)+' m/s² · N = mg − F sin θ = '+fmt(m*G9-F*Math.sin(th*D),1)+' N');task(2.5,k=>{const p=add(w,mul(sub(G.T,w),k*k));ln(G.T,p,C.mute,1);crate(p,0,'#888',0.45)},()=>{G.score++;say(L('Epavă reciclată: +1.','Wreck recycled: +1.'),'hit')})}],
['9.1',L('Aplică matricea de camuflaj','Apply a camo matrix'),()=>{tried('9.1');const sing=Math.random()<0.15;let M;do{M=[[pick([1,1.2,0.8,-1]),pick([0,0.5,-0.4])],[pick([0,0.3,-0.3]),pick([1,1.3,0.7])]]}while(Math.abs(det2(M))<0.2);if(sing)M=[[1,0.5],[2,1]];
  G.decoHist.push(M);G.deco=m22(M,G.deco);const v=m2v(M,[0.8,0]);say('M = [['+M[0].join(', ')+'], ['+M[1].join(', ')+']] · M·(0.8, 0) = ('+fmt(v[0])+', '+fmt(v[1])+') · det = '+fmt(det2(M)))}],
['9.2',L('Undo camuflaj (inversa)','Undo the camo (inverse)'),()=>{const M=G.decoHist.pop();if(!M)return say(L('Nimic de anulat.','Nothing to undo.'));tried('9.2');const d=det2(M);
  if(Math.abs(d)<1e-9){G.deco=[[1,0],[0,1]];G.decoHist=[];return say(L('det = 0: matricea e singulară, nu are inversă. Undo imposibil, sprite-ul se resetează.','det = 0: the matrix is singular and has no inverse. Undo impossible, the sprite resets.'),'miss')}
  const Mi=inv2(M);G.deco=m22(Mi,G.deco);say('det = '+fmt(d)+' → M⁻¹ = (1/det)[[d, −b], [−c, a]] = [['+fmt(Mi[0][0])+', '+fmt(Mi[0][1])+'], ['+fmt(Mi[1][0])+', '+fmt(Mi[1][1])+']]','hit')}],
['9.3',L('Combo: rotește apoi scalează, într-o matrice','Combo: rotate then scale, in one matrix'),()=>{tried('9.3');const a=pick([30,45,90]),s=pick([0.8,1.25]),Rm=[[Math.cos(a*D),-Math.sin(a*D)],[Math.sin(a*D),Math.cos(a*D)]],Sm=[[s,0],[0,s]],BA=m22(Sm,Rm);G.decoHist.push(BA);G.deco=m22(BA,G.deco);
  say(L('Întâi R(','First R(')+a+'°), '+L('apoi','then')+' S('+s+') → S·R = [['+fmt(BA[0][0])+', '+fmt(BA[0][1])+'], ['+fmt(BA[1][0])+', '+fmt(BA[1][1])+L(']] · o singură înmulțire pe vârf',']] · one multiplication per vertex'))}],
['10.1',L('Spawnează un val de inamici','Spawn an enemy wave'),()=>{if(G.E.filter(e=>e.alive).length>7)return say(L('Prea mulți inamici pe hartă.','Too many enemies on the map.'));tried('10.1');const ph=R(0,119);const ps=[0,120,240].map(b=>mp(mm(mT(...SPAWNPAD),mm(mR(b+ph),mS(1.3))),[1,0]));ps.forEach(p=>spawnE(p));
  say(L('Spawn: M = T(pad)·R(θ)·S(1.3) aplicat lui (1, 0), θ = ','Spawn: M = T(pad)·R(θ)·S(1.3) applied to (1, 0), θ = ')+ph+'°, '+(ph+120)+'°, '+(ph+240)+L('° · 3 inamici în ceață',' ° · 3 enemies in the fog'))}],
['10.2',L('Salvează tancul','Save the tank'),()=>{tried('10.2');G.save=mm(mT(...G.T),mm(mR(G.tur),mS(1)));const M=G.save;say(L('Salvat: ','Saved: ')+'M = [['+fmt(M[0][0])+', '+fmt(M[0][1])+', '+fmt(M[0][2])+'], ['+fmt(M[1][0])+', '+fmt(M[1][1])+', '+fmt(M[1][2])+']]')}],
['10.2',L('Încarcă salvarea (decodează)','Load the save (decode)'),()=>{const M=G.save;if(!M)return say(L('Nu există salvare.','No save yet.'));tried('10.2b');const t=[M[0][2],M[1][2]],th=Math.atan2(M[1][0],M[0][0])/D,s=Math.hypot(M[0][0],M[1][0]);G.T=t;G.tur=th;
  say(L('Decodat: ','Decoded: ')+'t = ('+fmt(t[0])+', '+fmt(t[1])+'), θ = atan2(m21, m11) = '+fmt(th,1)+'°, s = '+fmt(s),'hit')}],
['11.1',L('Rotește corpul tancului +45°','Rotate the hull +45°'),()=>{tried('11.1');const a0=G.hull;task(0.6,k=>{G.hull=a0+45*k},()=>{G.hull=(a0+45)%360;const psi=wrap(G.tur-G.hull),t=tip();say('φ = '+G.hull+'°, ψ = θ − φ = '+fmt(psi,1)+L('° (local) · vârful în lume = H + R(φ)·[(0.2, 0) + R(ψ)·(1.1, 0)] = (','° (local) · world tip = H + R(φ)·[(0.2, 0) + R(ψ)·(1.1, 0)] = (')+fmt(t[0])+', '+fmt(t[1])+L(') · turela rămâne pe țintă',') · the turret stays on target'))})}],
['11.2',L('Drona de escortă: zap','Escort drone: zap'),()=>{const cd=G.zapAt-tnow();if(cd>0)return say(L('Drona se reîncarcă: ','Drone recharging: ')+fmt(cd,0)+' s');const dpos=G.drone;if(!dpos)return;const e=G.E.filter(x=>x.alive).sort((a,b)=>len(sub(a.p,dpos))-len(sub(b.p,dpos)))[0];
  if(!e||len(sub(e.p,dpos))>4.5)return say(L('Niciun inamic la mai puțin de 4.5 de dronă.','No enemy within 4.5 of the drone.'));tried('11.2');G.zapAt=tnow()+12*SPD;
  say(L('Drona: W = T(tanc)·R(α)·T(1.8, 0) = (','Drone: W = T(tank)·R(α)·T(1.8, 0) = (')+fmt(dpos[0])+', '+fmt(dpos[1])+L(') · zap la distanța ',') · zap at distance ')+fmt(len(sub(e.p,dpos))),'hit');task(0.5,()=>{ln(G.drone||dpos,e.p,C.cyan||C.ally,3)},()=>kill(e,'drone'))}],
['12.1',L('Camera spion: rotește +30°','Spy camera: rotate +30°'),()=>{tried('12.1');const S=G.spy,a0=S.th;task(0.5,k=>{S.th=a0+30*k},()=>{S.th=(a0+30)%360;const F=Fcam(S.c,S.th,S.s),B=mp(F,[3,0]);say('F = T('+S.c.map(x=>fmt(x)).join(', ')+')·R('+S.th+'°)·S('+S.s+') · B′ = F·(3, 0, 1) = ('+fmt(B[0])+', '+fmt(B[1])+L(') · tot ce e în fereastră apare pe monitor, chiar și în ceață',') · whatever is inside the window shows on the monitor, even in the fog'))})}],
['12.1',L('Camera spion: zoom (s = 0.7 / 1 / 1.5)','Spy camera: zoom (s = 0.7 / 1 / 1.5)'),()=>{tried('12.1');const S=G.spy,n=S.s===1?1.5:S.s===1.5?0.7:1;S.s=n;say('s = '+n+' · '+(n<1?L('fereastră mai mică → zoom in, totul apare de ','smaller window → zoom in, everything looks ')+fmt(1/n,2)+L('× mai mare','× bigger'):n>1?L('fereastră mai mare → zoom out, vezi mai mult din ceață','bigger window → zoom out, you see more of the fog'):L('fără zoom','no zoom')))}],
['12.2',L('Monitor: citește poziția inamicului','Monitor: read the enemy position'),()=>{const S=G.spy,inW=G.E.filter(e=>{if(!e.alive)return false;const q=Vpt(S.c,S.th,S.s,e.p);return q[0]>=0&&q[0]<=3&&q[1]>=0&&q[1]<=2});if(!inW.length)return say(L('Monitorul e gol: niciun inamic în camera window. Rotește sau mută camera.','The monitor is empty: no enemy in the camera window. Rotate or move the camera.'),'miss');tried('12.2');
  const e=inW[0],q=Vpt(S.c,S.th,S.s,e.p);G.sel=G.E.indexOf(e);e.rev=Math.max(e.rev,tnow()+20);G.spyFeed=tnow()+6;say('V = S(1/'+S.s+')·R('+(-S.th)+'°)·T(−c) · V·('+fmt(e.p[0])+', '+fmt(e.p[1])+') = ('+fmt(q[0])+', '+fmt(q[1])+L(') pe monitor · țintă selectată',') on the monitor · target selected'),'hit')}],
['12.3',L('Camera spion: centrează pe țintă','Spy camera: lock on the target'),()=>{const e=target();if(!e)return say(L('Selectează întâi o țintă (click pe un inamic vizibil).','Select a target first (click a visible enemy).'),'miss');tried('12.3');const S=G.spy,c0=S.c.slice(),c1=sub(e.p,mul(rot([1.5,1],S.th),S.s));
  task(0.8,k=>{S.c=add(c0,mul(sub(c1,c0),k))},()=>{S.c=c1;G.spyFeed=tnow()+6;say('c = p − s·R(θ)·(1.5, 1) = ('+fmt(c1[0])+', '+fmt(c1[1])+L(') · ținta e în centrul monitorului',') · the target is in the centre of the monitor'),'hit')})}]
];

/* ---------------- drawing ---------------- */
function drawTankX(p,hull,turW){const g=el('g',{transform:'rotate('+(-hull)+' '+X(p[0])+' '+Y(p[1])+')'},LY);asc(p,['.-----.','|[(@)]|',"'ooooo'"],C.ally,13,g);abar(hasT('11.1')?add(p,[0.2*Math.cos(hull*D),0.2*Math.sin(hull*D)]):p,turW,0.55,1.1,'#FFFFFF');lb(p,'YOU',C.ally,0,34,'middle',11)}
function renderOps(){if(!play)return;const t=tnow();clear();
  el('rect',{x:X(FOGX),y:0,width:640-X(FOGX),height:400,fill:'rgba(170,170,200,0.09)'},LY);for(let i=0;i<6;i++)lb([FOGX+0.6+i*1.1,9.7-(i%2)*0.25],'░░',C.mute,0,0,'middle',10);lb([FOGX+0.15,9.4],L('CEAȚĂ','FOG'),C.mute,0,0,'start',11);
  if(hasT('1.3')){tower(TWA,'A');tower(TWB,'B')}
  if(hasT('1.4')){asc(DEPOT,['[DEPOT]'],C.ally,11)}
  if(hasT('1.5')){if(!G.MF&&t>G.mfNext){const Cp=[5.8+Math.random()*2.2,4.2+Math.random()*2.6],a=2+Math.random()*1.2,b=2+Math.random()*1.2,g=R(50,105),f=R(0,359),A=add(Cp,[b*Math.cos(f*D),b*Math.sin(f*D)]),B=add(Cp,[a*Math.cos((f+g)*D),a*Math.sin((f+g)*D)]);
      if([A,B].every(q=>q[0]>0.8&&q[0]<FOGX-0.2&&q[1]>2&&q[1]<9.3))G.MF={Cp,A,B,a,b,g}}
    const M=G.MF;if(M){el('polygon',{points:[M.Cp,M.A,M.B].map(P).join(' '),fill:'rgba(255,85,85,0.1)',stroke:C.en,'stroke-dasharray':'4 4','stroke-width':1.5},LY);lb(M.Cp,'γ='+M.g+'°',C.en,0,-8,'middle',10);
      lb(mul(add(M.Cp,M.A),0.5),'b='+fmt(M.b,1),C.en,0,0,'middle',10);lb(mul(add(M.Cp,M.B),0.5),'a='+fmt(M.a,1),C.en,0,0,'middle',10);if(!M.done)lb(mul(add(add(M.Cp,M.A),M.B),1/3),'?? MINES',C.en,0,4,'middle',11)}}
  if(hasT('6.2')){const l=[Math.cos(G.sun*D),Math.sin(G.sun*D)],sh=b=>{const v=Math.round(50+200*Math.max(0.1,b));return'rgb('+v+','+v+','+Math.round(v*0.6)+')'};asc(add(BLDG,mul(l,2.2)),['\\|/','-O-','/|\\'],C.you,10);
    asc(add(BLDG,[-0.35,0]),['#','#'],sh(dt([-1,0],l)),14);asc(BLDG,['=','#'],sh(dt([0,1],l)),14);asc(add(BLDG,[0.35,0]),['#','#'],sh(dt([1,0],l)),14)}
  if(hasT('6.3')){const w=ln([4,9.6],[13,9.6],'#AAAA55',4);w.setAttribute('stroke-dasharray','6 2')}
  if(hasT('8.1')){ln([12.8,4.1],[10,2.4],'#33AA33',2)}
  if(hasT('8.2')){ln([0.7,3],[0.7,8.2],C.mute,1,'2 3')}
  if(hasT('9.1')||hasT('9.3')){shape(mm(mT(...DECAL),[[G.deco[0][0]*0.6,G.deco[0][1]*0.6,0],[G.deco[1][0]*0.6,G.deco[1][1]*0.6,0],[0,0,1]]),SHIP,C.you);lb(DECAL,'decal',C.mute,0,26,'middle',10)}
  if(hasT('10.1'))ring(SPAWNPAD,1.3,'rgba(0,255,255,0.3)','3 4');
  if(hasT('3.1')){const y=PL.r*Math.sin(PL.w*t)+PL.c,at=Math.abs(y-PL.h)<0.2&&hasT('3.2');ln([PL.x,PL.c-PL.r-0.3],[PL.x,PL.c+PL.r+0.3],C.mute,1,'1 6');asc([PL.x,y],['[===]'],at?C.ok:C.ally,12);
    if(hasT('3.2')){asc([PL.lx,PL.h],['=|'],'#33AA33',11);if(G.scout==='wait')asc([PL.lx-0.3,PL.h+0.45],['S'],C.ally,13);if(G.scout==='on')asc([PL.x,y+0.45],['S'],C.ok,13)}}
  for(const w of G.wrecks)asc(w,['%#%'],'#777',11);
  if(hasT('2.2')&&G.radarUntil>t){const sw=(t*120)%360;ln(G.T,add(G.T,[7*Math.cos(sw*D),7*Math.sin(sw*D)]),'rgba(51,255,51,0.5)',1.5);ring(G.T,7,'rgba(51,255,51,0.2)','2 6');
    G.E.forEach(e=>{if(!e.alive||!inFog(e.p)||len(sub(e.p,G.T))>7)return;if(Math.abs(wrap(sw-ang(sub(e.p,G.T))))<12){e.rev=Math.max(e.rev,t+12)}})}
  G.E.forEach((e,i)=>{if(!e.alive)return;const v=visE(e);if(!v)return;if(hasT('6.1'))guard(e.p,e.f,35,'rgba(232,147,127,0.10)');else enemy(e.p,true);if(inFog(e.p))lb(e.p,'!',C.you,0,-20,'middle',14);if(target()===e)asc(e.p,['[     ]'],C.you,16)});
  if(hasT('2.3')){const w=add(OUTPOST,G.droneRel);ring(OUTPOST,len(G.droneRel),'rgba(255,176,0,0.2)','2 5');asc(OUTPOST,['^'],C.mute,11);droneAt(w,C.you)}
  if(hasT('12.1')){const S=G.spy,F=Fcam(S.c,S.th,S.s);camWin(F,C.you,'SPY');G.E.forEach(e=>{if(!e.alive||!inFog(e.p))return;const q=Vpt(S.c,S.th,S.s,e.p);if(q[0]>=0&&q[0]<=3&&q[1]>=0&&q[1]<=2)e.rev=Math.max(e.rev,t+1.5)});
    if(hasT('12.2')&&G.spyFeed>t)screenBox(G.E.filter(e=>e.alive).map(e=>[Vpt(S.c,S.th,S.s,e.p),C.en]))}
  drawTankX(G.T,G.hull,G.tur);
  if(hasT('11.2')){G.drone=add(G.T,[1.8*Math.cos(t*1.6),1.8*Math.sin(t*1.6)]);droneAt(G.drone,C.ally)}
  if(hasT('4.3')&&G.camOn){const e=target(),m=e?mul(add(G.T,e.p),0.5):G.T;G.cam=G.cam?add(G.cam,mul(sub(m,G.cam),0.08)):m;el('rect',{x:X(G.cam[0]-3.4),y:Y(G.cam[1]+2.2),width:6.8*U,height:4.4*U,fill:'none',stroke:C.you,'stroke-dasharray':'10 6','stroke-width':1.5},LY);lb([G.cam[0]-3.3,G.cam[1]+2.2],'CAM',C.you,2,12,'start',10)}
  if(hasT('4.2')&&G.mis<2&&t-G.misAt>25*SPD){G.mis++;G.misAt=t;stats()}
  if(G.E.filter(e=>e.alive).length<2&&Math.random()<0.002)spawnE(null,anyReveal()&&Math.random()<0.6);
  const run=G.tasks;G.tasks=[];const keep=[];for(const k of run){const kk=Math.min(1,(t-k.t0)/k.dur);try{k.step&&k.step(kk)}catch(e){}if(kk<1)keep.push(k);else{try{k.end&&k.end()}catch(e){}}}G.tasks=keep.concat(G.tasks);
}
setInterval(()=>{if(play&&document.querySelector('#studio.on'))renderOps()},motion?50:200);

function playPanel(){initOps();
  const groups={};OPS.forEach((o,i)=>{const ch=o[0].split('.')[0];(groups[ch]=groups[ch]||[]).push(i)});
  const nm=['','Triangles','Unit circle','Functions','Vectors','Kinematics','Dot product','Cross product','Dynamics','Matrices','TRS','Scene graphs','View / camera'];
  let h='<div class="tknav"><button class="btn2" id="tkall">☰ '+L('toate ticketele','all tickets')+'</button></div><div class="card"><h4>'+L('Avanpostul: joacă cu ce ai livrat','The outpost: play with what you shipped')+'</h4><p>'+L('Inamicii se ascund în <b>ceața</b> din dreapta. Fiecare ticket livrat deblochează o operațiune care face exact ce spunea brief-ul lui, cu aceeași formulă (o vezi în jurnal). Click pe un inamic ca să-l alegi ca țintă.','Enemies hide in the <b>fog</b> on the right. Every shipped ticket unlocks an operation that does exactly what its brief said, with the same formula (you see it in the log). Click an enemy to make it your target.')+'</p><p id="opstats"></p></div><div class="card"><h4>'+L('Jurnal','Log')+'</h4><div id="opslog" class="opslog"></div></div>';
  Object.keys(groups).sort((a,b)=>a-b).forEach(ch=>{h+='<div class="card"><h4>'+ch+' · '+nm[ch]+'</h4><div class="opsrow">'+groups[ch].map(i=>{const o=OPS[i],ok=hasT(o[0]);return'<button class="btn2" data-op="'+i+'"'+(ok?'':' disabled title="ship '+o[0]+'"')+'>'+o[1]+(ok?'':' · ship '+o[0])+'</button>'}).join('')+'</div></div>'});
  const p=$('stpanel');p.innerHTML=h;p.querySelectorAll('[data-op]').forEach(b=>b.addEventListener('click',()=>{try{OPS[+b.dataset.op][2]()}catch(e){say('error: '+e.message,'miss')}}));
  $('tkall').onclick=()=>$('board').scrollIntoView({block:'start'});
  if(!G.log.length)say(L('Bun venit la avanpost. Începe cu ce ai livrat: butoanele gri arată ce ticket îți lipsește.','Welcome to the outpost. Start with what you shipped: grey buttons tell you which ticket is missing.'));else{const lg=$('opslog');if(lg)lg.innerHTML=G.log.map((l,i)=>'<div style="opacity:'+(1-i*0.1)+'">'+l+'</div>').join('')}
  stats();renderOps()}
sv.addEventListener('click',ev=>{if(!play)return;const pt=sv.createSVGPoint();pt.x=ev.clientX;pt.y=ev.clientY;const q=pt.matrixTransform(sv.getScreenCTM().inverse()),w=[q.x/U,(H-q.y)/U];
  let best=-1,bd=1.3;G.E.forEach((e,i)=>{if(visE(e)){const d=len(sub(e.p,w));if(d<bd){bd=d;best=i}}});if(best>=0){G.sel=best;say(L('Țintă selectată.','Target selected.'))}else if(inFog(w))say(L('Nu vezi nimic acolo: e ceață. Folosește turnurile, radarul sau drona.','You see nothing there: it is fog. Use the towers, the radar or the drone.'))});

/*@@CHAPTERS@@*/

/* helpers used by tickets */
function radar(a,show){const c=[8,5],r=4;el('circle',{cx:X(8),cy:Y(5),r:r*U,fill:'rgba(125,255,168,0.06)',stroke:C.ok,'stroke-width':2},LY);for(let k=0;k<12;k++)ln(c,[8+r*Math.cos(k*30*D),5+r*Math.sin(k*30*D)],C.grid,1);ln([3.5,5],[12.5,5],C.mute,1);ln([8,0.6],[8,9.4],C.mute,1);
  const p=[8+r*Math.cos(a*D),5+r*Math.sin(a*D)];ln(c,p,C.ok,3);el('circle',{cx:X(p[0]),cy:Y(p[1]),r:7,fill:C.ok},LY);
  if(show==='cos'||show==='both')ln(c,[p[0],5],C.ally,4);if(show==='sin'||show==='both')ln([p[0],5],p,C.en,4);
  arcA(c,0.8,Math.min(0,a),Math.max(0,a),C.you);lb([12.4,8.6],a+'°',C.you,0,0,'end',22)}
function drone(p,b,mode){const O=[8,5],s=1;const Pw=[O[0]+p[0],O[1]+p[1]],r=Math.hypot(...p),al=Math.atan2(p[1],p[0])/D,Q=[O[0]+r*Math.cos((al+b)*D),O[1]+r*Math.sin((al+b)*D)];
  tower(O,'base');ring(O,r,C.mute,'5 6');el('circle',{cx:X(Pw[0]),cy:Y(Pw[1]),r:8,fill:C.ally},LY);lb(Pw,'P',C.ally,14,4,'start');
  arcA(O,r,al,al+b,C.you);marker(Q);lb(Q,"P′",C.you,-14,-6,'end');
  if(mode==='polar'||mode==='final'){ln(O,Pw,C.ally,2);ln(O,Q,C.you,2);arcA(O,1,0,al,C.ally);arcA(O,1.4,al,al+b,C.you);lb(O,'α',C.ally,52,-6);lb(O,'β',C.you,40,-40)}
  if(mode==='final')lb([1,9],"x′ = x cos β − y sin β,  y′ = x sin β + y cos β",C.ink,0,0,'start',15);
  if(mode==='pivot')lb([1,9],'P′ = B + R(β)·(P − B)',C.ink,0,0,'start',16)}
function droneScene(B,p,b,v,ans){const O=[8,5],W=q=>[O[0]+q[0],O[1]+q[1]];const Bw=W(B),Pw=W(p),r=Math.hypot(p[0]-B[0],p[1]-B[1]),al=Math.atan2(p[1]-B[1],p[0]-B[0])/D;
  ln([0.3,O[1]],[15.7,O[1]],C.mute,1);ln([O[0],0.3],[O[0],9.7],C.mute,1);lb([15.6,O[1]],'x',C.mute,0,-6,'end',12);lb([O[0],9.6],'y',C.mute,8,0,'start',12);
  tower(Bw,B[0]||B[1]?'B':'base');ring(Bw,r,C.mute,'5 6');el('circle',{cx:X(Pw[0]),cy:Y(Pw[1]),r:8,fill:C.ally},LY);lb(Pw,'P('+p+')',C.ally,12,4,'start',13);arcA(Bw,r,al,al+b,'rgba(255,209,102,0.5)');
  if(v){const M=W(v);const h=Math.hypot(v[0]-ans[0],v[1]-ans[1])<0.04;marker(M,h?C.ok:C.you);if(!h)el('circle',{cx:X(W(ans)[0]),cy:Y(W(ans)[1]),r:9,fill:'none',stroke:C.ok,'stroke-dasharray':'3 3'},LY)}}

/* ---------- state / UI ---------- */
S.st=S.st||{};
const st=id=>S.st[id]||(S.st[id]={lv:0,w:0});
const shipped=t=>st(t.id).lv>=t.lv;
let cur=TK.find(t=>!shipped(t))||TK[0],mode='learn',step=0,lvl=0,M=null,miss=0,play=false;
function list(){
  const nm=['','Triangles','Unit circle','Functions','Vectors','Kinematics','Dot product','Cross product','Dynamics','Matrices','Transformations (TRS)','Scene graphs','View transformation'],ch={};nm.forEach((n,i)=>{if(i)ch[i]='Chapter '+i+' · '+n+L(' (lecția ',' (lesson ')+i+')'});
  let h='';[...new Set(TK.map(t=>t.ch))].sort((a,b)=>a-b).forEach(c=>{h+='<p class="chap">'+ch[c]+'</p><div class="tickets">'+TK.filter(t=>t.ch===c).map(t=>{const s=st(t.id);return '<button class="tk'+(t===cur&&!play?' on':'')+(shipped(t)?' ship':'')+'" data-t="'+t.id+'"><small>Ticket '+t.id+' · '+t.tag+'</small><b>'+t.name+(shipped(t)?' ✓':'')+'</b><span class="pips">'+Array.from({length:t.lv},(_,i)=>'<i class="'+(i<s.lv?'d':'')+'"></i>').join('')+'</span></button>'}).join('')+'</div>'});
  h+='<p class="chap">Build</p><div class="tickets"><button class="tk'+(play?' on':'')+'" data-t="play"><small>Shipped: '+TK.filter(shipped).length+' / '+TK.length+'</small><b>Playtest your build ▶</b></button></div>';
  h+='';
  $('tklist').innerHTML=h;
  $('tklist').querySelectorAll('.tk').forEach(b=>b.addEventListener('click',()=>{if(b.dataset.t==='play'){play=true}else{play=false;cur=TK.find(t=>t.id===b.dataset.t);mode='learn';step=0;lvl=Math.min(st(cur.id).lv,cur.lv-1);M=null}list();panel();document.querySelector('#studio .ws').scrollIntoView({block:'start'})}));
}
function math(elm){try{renderMathInElement(elm,{delimiters:[{left:'\\[',right:'\\]',display:true},{left:'\\(',right:'\\)',display:false}],throwOnError:false})}catch(e){}}
function hud(t,c){const h=$('sthud');h.textContent=t||'';h.className='hud'+(c?' '+c:'')}
function panel(){
  const p=$('stpanel');
  if(play){playPanel();return}
  const t=cur,s=st(t.id),nx=TK.find(x=>!shipped(x)&&x!==t),ix=TK.indexOf(t);
  let h='<div class="tknav">'+(ix>0?'<button class="btn2" id="tkprev">◀ '+TK[ix-1].id+'</button>':'')+'<button class="btn2" id="tkall">☰ '+L('toate ticketele','all tickets')+'</button>'+(ix<TK.length-1?'<button class="btn2" id="tknext">'+TK[ix+1].id+' ▶</button>':'')+'</div>';
  if(shipped(t)&&nx)h+='<p class="nextup"><button class="chk" id="tkgo">'+L('Următorul ticket nelivrat: ','Next unshipped ticket: ')+nx.id+' '+nx.name+' ▶</button></p>';
  h+='<div class="card"><p class="stepn">Ticket '+t.id+' · '+t.tag+'</p><h4>'+t.name+'</h4>'+(shipped(t)?L('<div class="ship-banner">Shipped ✓ Mecanica e acum în build: o găsești la Playtest.</div>','<div class=\"ship-banner\">Shipped ✓ The mechanic is now in the build: find it under Playtest.</div>'):'')+'<p style="margin:0">'+t.brief+'</p></div>';
  if(mode==='learn'){h+='<div class="card"><p class="stepn">'+L('Learn · pasul ','Learn · step ')+(step+1)+L(' din ',' of ')+t.learn.length+'</p><div id="lt">'+t.learn[step][0]+'</div><div class="row" style="margin-top:10px"><button class="btn2" id="lb" '+(step?'':'disabled')+L('>← Înapoi</button>','>← Back</button>')+(step<t.learn.length-1?L('<button class="chk" id="ln">Următorul pas →</button>','<button class=\"chk\" id=\"ln\">Next step →</button>'):'<button class="chk" id="lgo">Start missions →</button>')+'</div></div>';
    h+=L('<p class="hint">Poți sări direct la misiuni: <a href="#studio" id="skip">start missions</a>.</p>','<p class=\"hint\">You can jump straight to the missions: <a href=\"#studio\" id=\"skip\">start missions</a>.</p>')}
  else{h+='<div class="card"><p class="stepn">'+L('Missions · trebuie ','Missions · you need ')+(t.need||2)+L(' lovituri pe nivel ca să-l treci</p><div class="lv">',' hits per level to clear it</p><div class=\"lv\">')+Array.from({length:t.lv},(_,i)=>'<button data-l="'+i+'" class="'+(i<s.lv?'d':'')+(i===lvl?' cur':'')+'">Level '+(i+1)+'</button>').join('')+'<button class="btn2" id="relearn" style="min-height:40px">↺ Learn</button></div>';
    h+='<p id="mq"></p><div class="ans" id="mf"></div><div class="row"><button class="chk" id="mfire">Fire</button><button class="btn2" id="mnew">New mission</button><span class="res" id="mres"></span></div><p id="mhint" class="hint"></p><details id="msold" hidden><summary>Show worked solution</summary><div id="msol"></div></details></div>'}
  p.innerHTML=h;math(p);
  const go=tt=>{cur=tt;play=false;mode='learn';step=0;lvl=Math.min(st(cur.id).lv,cur.lv-1);M=null;list();panel();document.querySelector('#studio .ws').scrollIntoView({block:'start'})};
  if($('tkprev'))$('tkprev').onclick=()=>go(TK[ix-1]);if($('tknext'))$('tknext').onclick=()=>go(TK[ix+1]);if($('tkgo'))$('tkgo').onclick=()=>go(nx);$('tkall').onclick=()=>$('board').scrollIntoView({block:'start'});
  if(mode==='learn'){clear();t.learn[step][1]();hud('');
    if($('lb'))$('lb').onclick=()=>{step--;panel()};if($('ln'))$('ln').onclick=()=>{step++;panel()};if($('lgo'))$('lgo').onclick=()=>{mode='play';panel()};$('skip').onclick=e=>{e.preventDefault();mode='play';panel()}}
  else{p.querySelectorAll('.lv button[data-l]').forEach(b=>b.onclick=()=>{lvl=+b.dataset.l;M=null;panel()});$('relearn').onclick=()=>{mode='learn';step=0;panel()};$('mnew').onclick=()=>{M=null;mission()};$('mfire').onclick=fire;mission()}
}
function mission(){
  if(!M){M=cur.gen(lvl);miss=0}
  $('mq').innerHTML=M.q;math($('mq'));
  $('mf').innerHTML=M.f.map((f,i)=>'<label for="sf'+i+'">'+f[0]+'<input id="sf'+i+'" autocomplete="off" spellcheck="false"><small></small></label>').join('');
  $('mf').querySelectorAll('input').forEach(i=>i.addEventListener('keydown',e=>{if(e.key==='Enter')fire()}));
  $('mres').textContent='Hits: '+st(cur.id).w+' / '+(cur.need||2);$('mres').className='res';$('mhint').textContent='';$('msold').hidden=true;$('msold').open=false;$('msol').innerHTML=M.sol;math($('msol'));
  clear();M.draw(null);hud('Level '+(lvl+1)+(st(cur.id).lv>lvl?' (cleared, replay)':'')+': read the mission, compute, fire.');
  const f=$('sf0');if(f&&matchMedia('(pointer:fine)').matches)f.focus();
}
function fire(){
  const ins=[...$('mf').querySelectorAll('input')];let bad=false;
  const v=ins.map((inp,i)=>{const raw=inp.value;const sm=inp.nextElementSibling;sm.textContent='';inp.classList.remove('good','bad');
    if(M.exact&&/[a-z]/i.test(raw.replace(/sqrt|pi/gi,''))){sm.textContent='no calculator: exact values only';inp.classList.add('bad');bad=true;return NaN}
    const x=evalx(raw);if(isNaN(x)){sm.textContent='can’t read that';inp.classList.add('bad');bad=true}return x});
  if(bad)return;
  const ok=M.f.map((f,i)=>{let d=Math.abs(v[i]-f[1]);if(M.mod)d=Math.min(d,Math.abs(M.mod-d%M.mod));return d<=f[2]});
  ins.forEach((inp,i)=>inp.classList.add(ok[i]?'good':'bad'));
  clear();M.draw(v);const msg=M.fire(v);const all=ok.every(Boolean);
  const s=st(cur.id),need=cur.need||2;
  if(all){if(s.lv===lvl){s.w++;if(s.w>=need){s.lv++;s.w=0}}save();prog();list();
    const lvUp=s.lv>lvl;hud(msg+(lvUp?(s.lv>=cur.lv?'  TICKET SHIPPED ✓':'  Level cleared!'):''),'hit');
    $('mres').textContent=lvUp?(s.lv>=cur.lv?'Shipped ✓':'Level '+(lvl+1)+' cleared ✓'):'Hit ✓ ('+s.w+' / '+need+')';$('mres').className='res all';
    setTimeout(()=>{if(lvUp){if(s.lv>=cur.lv){panel()}else{lvl=s.lv;M=null;panel()}}else{M=null;mission()}},motion?1600:300)}
  else{miss++;hud(msg,'miss');$('mres').textContent='Miss';$('mres').className='res';$('mhint').textContent='Hint: '+M.hint;if(miss>=2)$('msold').hidden=false}
}

/* ---------- playtest: see chapters/99_ops.js ---------- */

document.querySelectorAll('#studio [data-go]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const d=$(a.dataset.go);if(a.dataset.go==='how')d.open=true;d.scrollIntoView({block:'start'})}));
list();panel();
window.__studio={TK,st,M:()=>M};
}}

prog();
route();
/* ================= QUICK CHECK: fast questions + mini mock, generated fresh every time ================= */
{const QB=$('quizbox');if(QB){
const qR=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),qP=a=>a[Math.floor(Math.random()*a.length)],Dg=Math.PI/180;
const fm=(v,d=4)=>{const x=+(+v).toFixed(d);return(Object.is(x,-0)?0:x).toString()};
const sq=x=>x*x;
const TOP={l0:L('Aritmetică','Arithmetic'),l1:L('Triunghiuri','Triangles'),l2:L('Cercul unitate','Unit circle'),l3:L('Funcții','Functions'),l4:L('Vectori','Vectors'),l5:L('Cinematică','Kinematics'),l6:'Dot product',l7:'Cross product',l8:L('Dinamică','Dynamics'),l9:L('Matrici','Matrices'),l10:'TRS',l11:'Scene graphs',l12:'View'};
const TK2={l1:'1.1–1.5',l2:'2.1–2.4',l3:'3.1–3.2',l4:'4.1–4.3',l5:'5.1–5.2',l6:'6.1–6.3',l7:'7.1–7.2',l8:'8.1–8.3',l9:'9.1–9.3',l10:'10.1–10.2',l11:'11.1–11.2',l12:'12.1–12.3'};
const EX={30:['\\frac{\\sqrt3}{2}','\\frac12'],45:['\\frac{\\sqrt2}{2}','\\frac{\\sqrt2}{2}'],60:['\\frac12','\\frac{\\sqrt3}{2}'],120:['-\\frac12','\\frac{\\sqrt3}{2}'],135:['-\\frac{\\sqrt2}{2}','\\frac{\\sqrt2}{2}'],150:['-\\frac{\\sqrt3}{2}','\\frac12'],210:['-\\frac{\\sqrt3}{2}','-\\frac12'],225:['-\\frac{\\sqrt2}{2}','-\\frac{\\sqrt2}{2}'],240:['-\\frac12','-\\frac{\\sqrt3}{2}'],300:['\\frac12','-\\frac{\\sqrt3}{2}'],315:['\\frac{\\sqrt2}{2}','-\\frac{\\sqrt2}{2}'],330:['\\frac{\\sqrt3}{2}','-\\frac12']};
const ALLEX=['\\frac12','-\\frac12','\\frac{\\sqrt2}{2}','-\\frac{\\sqrt2}{2}','\\frac{\\sqrt3}{2}','-\\frac{\\sqrt3}{2}'];
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const G9q=9.81;
/* each generator: () => {q, a (number) | mc:[options], ai (index), tol, sol} */
const GEN={
l0:[
()=>{const b=qP([3,4,5,6,8]),d=qP([2,3,4,6,10]),a=qR(1,b-1),c=qR(1,d-1),n=a*d+c*b,m=b*d,g=gcd(n,m);return{q:`\\(\\dfrac{${a}}{${b}}+\\dfrac{${c}}{${d}}=\\,?\\) ${L('(fracție sau zecimal)','(fraction or decimal)')}`,a:n/m,tol:0.001,sol:`\\(\\dfrac{${a}\\cdot${d}+${c}\\cdot${b}}{${b}\\cdot${d}}=\\dfrac{${n}}{${m}}=\\dfrac{${n/g}}{${m/g}}\\approx${fm(n/m)}\\)`}},
()=>{const b=qP([2,3,5]),m=qR(2,6),n=qR(-3,-1),p=qR(0,3),e=m+n-p;return{q:`\\(\\dfrac{${b}^{${m}}\\cdot ${b}^{${n}}}{${b}^{${p}}}=\\,?\\)`,a:Math.pow(b,e),tol:0.0001,sol:`${L('Exponenții se adună/scad','Add/subtract the exponents')}: \\(${b}^{${m}+(${n})-${p}}=${b}^{${e}}=${fm(Math.pow(b,e),6)}\\)`}},
()=>{const a=qR(2,9),e1=qR(2,6),b=qR(2,5),e2=-qR(3,8),v=a*b*Math.pow(10,e1+e2);return{q:`\\((${a}\\times10^{${e1}})\\cdot(${b}\\times10^{${e2}})=\\,?\\)`,a:v,tol:Math.abs(v)*1e-6,sol:`\\(${a*b}\\times10^{${e1+e2}}=${fm(v,10)}\\)`}},
()=>{const p=qP([5,12,15,20,35,40,75]),y=qP([40,60,80,120,250,360]),v=p*y/100;return{q:`${p}% ${L('din','of')} ${y} = ?`,a:v,tol:0.001,sol:`\\(\\frac{${p}}{100}\\cdot${y}=${fm(v)}\\)`}},
()=>{const a=qR(2,9),b=qR(2,9);return{q:`\\(\\sqrt{${a*a*b}}\\) ${L('simplificat: dacă e','simplified: if it is')} \\(k\\sqrt{${b}}\\), k = ?`,a:a,tol:0,sol:`\\(\\sqrt{${a*a}\\cdot${b}}=${a}\\sqrt{${b}}\\)`}}
],
l1:[
()=>{const t=qP([[3,4],[5,12],[8,15],[6,8],[7,24],[2,5],[4,7]]),c=Math.hypot(...t);return{q:`${L('Catete','Legs')} ${t[0]} ${L('și','and')} ${t[1]}. ${L('Ipotenuza','Hypotenuse')} c = ?`,a:c,tol:0.01,sol:`\\(c=\\sqrt{${t[0]}^2+${t[1]}^2}=\\sqrt{${t[0]**2+t[1]**2}}\\approx${fm(c)}\\)`}},
()=>{const h=qR(8,20),o=qR(2,h-1),a=Math.asin(o/h)/Dg;return{q:`${L('Triunghi dreptunghic: cateta opusă lui α e','Right triangle: the side opposite α is')} ${o}, ${L('ipotenuza','the hypotenuse')} ${h}. α = ? (°)`,a,tol:0.05,sol:`\\(\\sin\\alpha=\\frac{${o}}{${h}}\\Rightarrow\\alpha=\\arcsin(${fm(o/h)})\\approx${fm(a,2)}^\\circ\\)`}},
()=>{const al=qR(25,70),be=qR(30,80),a=qR(5,20),b=a*Math.sin(be*Dg)/Math.sin(al*Dg);return{q:`α = ${al}°, β = ${be}°, a = ${a}. b = ? (Law of Sines)`,a:b,tol:0.01,sol:`\\(b=\\dfrac{a\\sin\\beta}{\\sin\\alpha}=\\dfrac{${a}\\sin${be}^\\circ}{\\sin${al}^\\circ}\\approx${fm(b)}\\)`}},
()=>{const a=qR(4,15),b=qR(4,15),g=qR(30,140),c=Math.sqrt(a*a+b*b-2*a*b*Math.cos(g*Dg));return{q:`a = ${a}, b = ${b}, γ = ${g}°. c = ? (Law of Cosines)`,a:c,tol:0.01,sol:`\\(c=\\sqrt{${a}^2+${b}^2-2\\cdot${a}\\cdot${b}\\cos${g}^\\circ}\\approx${fm(c)}\\)`}},
()=>{const a=qR(3,12),b=qR(3,12),g=qR(20,150),A=a*b*Math.sin(g*Dg)/2;return{q:`a = ${a}, b = ${b}, ${L('unghiul dintre ele','the angle between them')} γ = ${g}°. ${L('Aria','Area')} = ?`,a:A,tol:0.01,sol:`\\(A=\\tfrac12ab\\sin\\gamma=\\tfrac12\\cdot${a}\\cdot${b}\\sin${g}^\\circ\\approx${fm(A)}\\)`}},
()=>{const d=qP([15,36,72,105,135,150,210,270,330]);return{q:`${d}° ${L('în radiani','in radians')} = ? (${L('poți scrie','you can type')} 3pi/4)`,a:d*Dg,tol:0.001,sol:`\\(${d}\\cdot\\frac{\\pi}{180}\\approx${fm(d*Dg)}\\)`}}
],
l2:[
()=>{const k=+qP(Object.keys(EX)),f=qR(0,1),fn=f?'\\sin':'\\cos',r=EX[k][f],ops=[...new Set([r,...ALLEX.sort(()=>Math.random()-0.5)])].slice(0,4).sort(()=>Math.random()-0.5);return{q:`\\(${fn}\\,${k}^\\circ=\\,?\\) ${L('(valoare exactă)','(exact value)')}`,mc:ops.map(o=>`\\(${o}\\)`),ai:ops.indexOf(r),sol:`${L('Unghi de referință + semnul din cadran','Reference angle + the sign from the quadrant')} → \\(${fn}\\,${k}^\\circ=${r}\\)`}},
()=>{const p=qP([[5,6],[3,4],[7,4],[2,3],[4,3],[11,6],[5,4]]),d=p[0]*180/p[1];return{q:`\\(\\dfrac{${p[0]}\\pi}{${p[1]}}\\) ${L('în grade','in degrees')} = ?`,a:d,tol:0.01,sol:`\\(\\dfrac{${p[0]}\\cdot180^\\circ}{${p[1]}}=${fm(d)}^\\circ\\)`}},
()=>{let x,y;do{x=qR(-6,6);y=qR(-6,6)}while(!x||!y);let a=Math.atan2(y,x)/Dg;if(a<0)a+=360;return{q:`${L('Unghiul vectorului','The angle of the vector')} (${x}, ${y}) ${L('față de +x, în [0°, 360°)','from +x, in [0°, 360°)')} = ?`,a,tol:0.05,sol:`atan2(${y}, ${x}) ${L('ține cont de cadran','respects the quadrant')}: \\(\\arctan\\frac{${y}}{${x}}=${fm(Math.atan(y/x)/Dg,2)}^\\circ\\) → ${fm(a,2)}°`}},
()=>{const qd=qR(1,4),s=[[1,1],[-1,1],[-1,-1],[1,-1]][qd-1],ops=['Q1','Q2','Q3','Q4'];return{q:`cos θ ${s[0]>0?'> 0':'< 0'} ${L('și','and')} sin θ ${s[1]>0?'> 0':'< 0'}. ${L('În ce cadran e θ?','Which quadrant is θ in?')}`,mc:ops,ai:qd-1,sol:`cos = x, sin = y → x ${s[0]>0?'>':'<'} 0, y ${s[1]>0?'>':'<'} 0 → Q${qd}`}},
()=>{const r=qR(2,6),t=qP([30,45,60,120,150,210,240,300,330]),x=r*Math.cos(t*Dg);return{q:`${L('Vârful țevii','Barrel tip')}: r = ${r}, θ = ${t}°, ${L('centrul în origine','centre at the origin')}. x = ?`,a:x,tol:0.01,sol:`\\(x=r\\cos\\theta=${r}\\cos${t}^\\circ\\approx${fm(x)}\\)`}}
],
l3:[
()=>{const c=qR(1,6),r=qP([1,1.5,2,3]),w=qR(0,1);return{q:`${L('Sinusoida are max','The sine wave has max')} ${c+r} ${L('și min','and min')} ${c-r}. ${w?L('Amplitudinea r','The amplitude r'):L('Linia de mijloc c','The midline c')} = ?`,a:w?r:c,tol:0.001,sol:w?`\\(r=\\frac{${c+r}-(${c-r})}{2}=${r}\\)`:`\\(c=\\frac{${c+r}+(${c-r})}{2}=${c}\\)`}},
()=>{const T=qP([2,3,4,5,8,10]);return{q:`${L('Perioada','Period')} T = ${T} s. ω = ? (rad/s)`,a:2*Math.PI/T,tol:0.001,sol:`\\(\\omega=\\frac{2\\pi}{T}=\\frac{2\\pi}{${T}}\\approx${fm(2*Math.PI/T)}\\)`}},
()=>{const r=qR(1,4),w=qP([1,2,0.5,1.5]),th=qP([0,0.5,-1,1]),c=qR(0,5),t=qR(1,4),y=r*Math.sin(w*t+th)+c;return{q:`\\(y(t)=${r}\\sin(${w}t${th<0?th:'+'+th})+${c}\\) ${L('(radiani)','(radians)')}. y(${t}) = ?`,a:y,tol:0.01,sol:`\\(${r}\\sin(${fm(w*t+th)})+${c}\\approx${fm(y)}\\)`}},
()=>{const w=qP([1,2,0.5,Math.PI/2]),t0=qP([0.5,1,1.5,2]);return{q:`ω = ${fm(w)}; ${L('graficul taie linia de mijloc urcând la','the graph crosses the midline going up at')} t₀ = ${t0}. θ = ? (rad)`,a:-w*t0,tol:0.005,sol:`\\(\\theta=-\\omega t_0=-${fm(w)}\\cdot${t0}\\approx${fm(-w*t0)}\\)`}},
()=>{const r=qP([2,3]),c=qR(2,4),h=c+qP([1,-1]),k=(h-c)/r,u=Math.asin(k),t=u>=0?u:u+2*Math.PI;return{q:`\\(y(t)=${r}\\sin t+${c}\\). ${L('Primul t > 0 cu y = ','First t > 0 with y = ')}${h}?`,a:t,tol:0.005,sol:`\\(\\sin t=\\frac{${h}-${c}}{${r}}\\Rightarrow t=\\arcsin(${fm(k)})\\approx${fm(u)}\\)`+(u<0?` → +2π = ${fm(t)}`:'')}}
],
l4:[
()=>{const x=qR(-9,9),y=qR(-9,9),m=Math.hypot(x,y);return{q:`‖(${x}, ${y})‖ = ?`,a:m,tol:0.01,sol:`\\(\\sqrt{${x}^2+${y}^2}=\\sqrt{${x*x+y*y}}\\approx${fm(m)}\\)`}},
()=>{const a=[qR(-5,5),qR(-5,5)],b=[qR(-5,5),qR(-5,5)],k=qP([2,3,-1,-2]);return{q:`a = (${a}), b = (${b}). ${L('Componenta x a lui','The x-component of')} ${k}a + b = ?`,a:k*a[0]+b[0],tol:0,sol:`\\(${k}\\cdot${a[0]}+${b[0]}=${k*a[0]+b[0]}\\)`}},
()=>{let x,y;do{x=qR(-8,8);y=qR(-8,8)}while(!x&&!y);const m=Math.hypot(x,y);return{q:`${L('Vectorul unitate al lui','The unit vector of')} (${x}, ${y}): ${L('componenta y','its y-component')} = ?`,a:y/m,tol:0.002,sol:`\\(\\frac{${y}}{\\sqrt{${x*x+y*y}}}\\approx${fm(y/m)}\\)`}},
()=>{const A=[qR(0,5),qR(0,5)],B=[qR(6,14),qR(0,8)],t=qP([0.25,0.4,0.5,0.75,0.2]),x=A[0]+t*(B[0]-A[0]);return{q:`Lerp(A, B, t), A = (${A}), B = (${B}), t = ${t}: x = ?`,a:x,tol:0.001,sol:`\\(x=${A[0]}+${t}(${B[0]}-${A[0]})=${fm(x)}\\)`}},
()=>{const M=[qR(0,5),qR(0,5)],T=[qR(6,12),qR(4,10)],s=qR(2,6),d=[T[0]-M[0],T[1]-M[1]],v=s*d[0]/Math.hypot(...d);return{q:`${L('Racheta în','Missile at')} (${M}) → ${L('ținta','target')} (${T}), speed ${s}. vₓ = ?`,a:v,tol:0.01,sol:`\\(\\hat d=\\frac{(${d})}{${fm(Math.hypot(...d))}},\\;v_x=${s}\\cdot${fm(d[0]/Math.hypot(...d))}\\approx${fm(v)}\\)`}}
],
l5:[
()=>{const v=qR(10,40),a=qR(20,70),t=v*Math.sin(a*Dg)/G9q;return{q:`v₀ = ${v} m/s, α = ${a}°, g = 9.81. t_top = ? (s)`,a:t,tol:0.01,sol:`\\(t_{top}=\\frac{v_0\\sin\\alpha}{g}=\\frac{${v}\\sin${a}^\\circ}{9.81}\\approx${fm(t)}\\)`}},
()=>{const v=qR(10,40),a=qR(20,70),y=sq(v*Math.sin(a*Dg))/(2*G9q);return{q:`v₀ = ${v} m/s, α = ${a}°, g = 9.81. y_max = ? (m)`,a:y,tol:0.02,sol:`\\(y_{max}=\\frac{(v_0\\sin\\alpha)^2}{2g}\\approx${fm(y)}\\)`}},
()=>{const v=qR(10,40),a=qR(20,70),R=v*v*Math.sin(2*a*Dg)/G9q;return{q:`v₀ = ${v} m/s, α = ${a}°, ${L('teren plat','flat ground')}, g = 9.81. ${L('Bătaia','Range')} = ? (m)`,a:R,tol:0.05,sol:`\\(R=v_0\\cos\\alpha\\cdot\\frac{2v_0\\sin\\alpha}{g}\\approx${fm(R)}\\)`}},
()=>{const v=qR(10,30),a=-qP([2,3,4,5,6]),d=-v*v/(2*a);return{q:`v₀ = ${v} m/s, a = ${a} m/s². ${L('Distanța de oprire','Stopping distance')} = ? (m)`,a:d,tol:0.01,sol:`\\(0=v_0^2+2a\\Delta x\\Rightarrow\\Delta x=-\\frac{${v}^2}{2(${a})}=${fm(d)}\\)`}},
()=>{const v=qR(0,15),a=qP([2,-2,3,-3,1.5]),t=qR(1,5),x=v*t+a*t*t/2;return{q:`v₀ = ${v} m/s, a = ${a} m/s², t = ${t} s. ${L('Deplasarea','Displacement')} x = ?`,a:x,tol:0.01,sol:`\\(x=v_0t+\\tfrac12at^2=${v}\\cdot${t}+\\tfrac12(${a})${t}^2=${fm(x)}\\)`}}
],
l6:[
()=>{const a=[qR(-6,6),qR(-6,6)],b=[qR(-6,6),qR(-6,6)];return{q:`(${a}) · (${b}) = ?`,a:a[0]*b[0]+a[1]*b[1],tol:0,sol:`\\(${a[0]}\\cdot${b[0]}+${a[1]}\\cdot${b[1]}=${a[0]*b[0]+a[1]*b[1]}\\)`}},
()=>{let a,b;do{a=[qR(-6,6),qR(-6,6)];b=[qR(-6,6),qR(-6,6)]}while(!Math.hypot(...a)||!Math.hypot(...b));const d=a[0]*b[0]+a[1]*b[1],ph=Math.acos(d/Math.hypot(...a)/Math.hypot(...b))/Dg;return{q:`${L('Unghiul dintre','The angle between')} (${a}) ${L('și','and')} (${b}) = ? (°)`,a:ph,tol:0.05,sol:`\\(\\varphi=\\arccos\\frac{${d}}{${fm(Math.hypot(...a))}\\cdot${fm(Math.hypot(...b))}}\\approx${fm(ph,2)}^\\circ\\)`}},
()=>{const f=qP([[1,0],[0,1],[-1,0],[1,1],[2,-1]]),d=[qR(-6,6),qR(-6,6)],v=f[0]*d[0]+f[1]*d[1];if(!v)return GEN.l6[2]();return{q:`${L('Garda privește spre','The guard faces')} f = (${f}); ${L('tu ești la','you are at')} d = (${d}) ${L('față de ea. Ești în fața sau în spatele ei?','relative to it. Are you in front of it or behind it?')}`,mc:[L('în față','in front'),L('în spate','behind')],ai:v>0?0:1,sol:`f · d = ${v} ${v>0?'> 0 → '+L('în față','in front'):'< 0 → '+L('în spate','behind')}`}},
()=>{const n=qP([[0,1],[1,0],[0.6,0.8],[0.8,0.6]]),l=[qR(-4,4),qR(1,5)],m=Math.hypot(...l),b=Math.max(0,(n[0]*l[0]+n[1]*l[1])/m);return{q:`n̂ = (${n}), l = (${l}). ${L('Luminozitatea','Brightness')} max(0, n̂·l̂) = ?`,a:b,tol:0.005,sol:`\\(\\hat l=\\frac{(${l})}{${fm(m)}}\\Rightarrow\\hat n\\cdot\\hat l\\approx${fm((n[0]*l[0]+n[1]*l[1])/m)}\\)`}}
],
l7:[
()=>{const a=[qR(-6,6),qR(-6,6)],b=[qR(-6,6),qR(-6,6)],z=a[0]*b[1]-a[1]*b[0];return{q:`2D: (${a}) × (${b}) = ? (${L('componenta z','the z-component')})`,a:z,tol:0,sol:`\\(${a[0]}\\cdot${b[1]}-${a[1]}\\cdot${b[0]}=${z}\\)`}},
()=>{const a=[qR(-4,4),qR(-4,4),qR(-4,4)],b=[qR(-4,4),qR(-4,4),qR(-4,4)],i=qR(0,2),c=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];return{q:`a = (${a}), b = (${b}). ${L('Componenta','The')} ${'xyz'[i]} ${L('a lui a × b','component of a × b')} = ?`,a:c[i],tol:0,sol:`\\(a\\times b=(${c})\\)`}},
()=>{const a=[qR(-4,4),qR(-4,4),qR(-4,4)],b=[qR(-4,4),qR(-4,4),qR(-4,4)],c=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],A=Math.hypot(...c)/2;if(!A)return GEN.l7[2]();return{q:`${L('Aria triunghiului format de','The area of the triangle spanned by')} a = (${a}) ${L('și','and')} b = (${b}) = ?`,a:A,tol:0.01,sol:`\\(\\tfrac12\\|a\\times b\\|=\\tfrac12\\|(${c})\\|\\approx${fm(A)}\\)`}},
()=>{const f=qP([[1,0],[0,1],[1,1],[-1,2]]),d=[qR(-6,6),qR(-6,6)],z=f[0]*d[1]-f[1]*d[0];if(!z)return GEN.l7[3]();return{q:`${L('Drona privește spre','The drone faces')} f = (${f}), ${L('ținta e la','the target is at')} d = (${d}). ${L('Încotro virează?','Which way does it turn?')}`,mc:[L('stânga','left'),L('dreapta','right')],ai:z>0?0:1,sol:`f × d = ${z} ${z>0?'> 0 → '+L('stânga','left'):'< 0 → '+L('dreapta','right')}`}}
],
l8:[
()=>{const t=qR(10,60),a=G9q*Math.sin(t*Dg);return{q:`${L('Rampă fără frecare','Frictionless ramp')}, θ = ${t}°, g = 9.81. a = ?`,a,tol:0.01,sol:`\\(a=g\\sin\\theta=9.81\\sin${t}^\\circ\\approx${fm(a)}\\)`}},
()=>{const m=qR(2,50),t=qR(10,60),N=m*G9q*Math.cos(t*Dg);return{q:`m = ${m} kg ${L('pe o rampă','on a ramp')} θ = ${t}°, g = 9.81. N = ? (N)`,a:N,tol:0.05,sol:`\\(N=mg\\cos\\theta\\approx${fm(N)}\\)`}},
()=>{const m=qR(50,100),a=qP([1,2,3]),up=qR(0,1),N=m*(G9q+(up?a:-a));return{q:`${L('Lift, accelerează','Lift accelerating')} ${up?L('în sus','upward'):L('în jos','downward')} ${L('cu','at')} ${a} m/s², m = ${m} kg, g = 9.81. N = ?`,a:N,tol:0.05,sol:`\\(N=m(g${up?'+':'-'}a)=${m}(9.81${up?'+':'-'}${a})=${fm(N)}\\)`}},
()=>{const m=qR(5,40),F=qR(20,200),t=qR(10,45),ax=F*Math.cos(t*Dg)/m;return{q:`m = ${m} kg, F = ${F} N ${L('sub','at')} ${t}°, ${L('fără frecare','no friction')}. aₓ = ?`,a:ax,tol:0.01,sol:`\\(a_x=\\frac{F\\cos\\theta}{m}\\approx${fm(ax)}\\)`}}
],
l9:[
()=>{const M=[[qR(-5,5),qR(-5,5)],[qR(-5,5),qR(-5,5)]],d=M[0][0]*M[1][1]-M[0][1]*M[1][0];return{q:`\\(\\det\\begin{bmatrix}${M[0][0]}&${M[0][1]}\\\\${M[1][0]}&${M[1][1]}\\end{bmatrix}=\\,?\\)`,a:d,tol:0,sol:`\\(ad-bc=${M[0][0]}\\cdot${M[1][1]}-(${M[0][1]})(${M[1][0]})=${d}\\)`}},
()=>{const M=[[qR(-4,4),qR(-4,4)],[qR(-4,4),qR(-4,4)]],v=[qR(-4,4),qR(-4,4)],r=qR(0,1),x=M[r][0]*v[0]+M[r][1]*v[1];return{q:`\\(\\begin{bmatrix}${M[0][0]}&${M[0][1]}\\\\${M[1][0]}&${M[1][1]}\\end{bmatrix}\\begin{bmatrix}${v[0]}\\\\${v[1]}\\end{bmatrix}\\): ${L('componenta','component')} ${r?'y':'x'} = ?`,a:x,tol:0,sol:`${L('rândul','row')} ${r+1} · v = ${M[r][0]}·${v[0]} + ${M[r][1]}·${v[1]} = ${x}`}},
()=>{let M,d;do{M=[[qR(-4,4),qR(-4,4)],[qR(-4,4),qR(-4,4)]];d=M[0][0]*M[1][1]-M[0][1]*M[1][0]}while(!d);const e=qR(0,3),I=[M[1][1]/d,-M[0][1]/d,-M[1][0]/d,M[0][0]/d];return{q:`\\(M=\\begin{bmatrix}${M[0][0]}&${M[0][1]}\\\\${M[1][0]}&${M[1][1]}\\end{bmatrix}\\). ${L('Elementul','Entry')} ${['(1,1)','(1,2)','(2,1)','(2,2)'][e]} ${L('din','of')} \\(M^{-1}\\) = ?`,a:I[e],tol:0.002,sol:`\\(M^{-1}=\\frac1{${d}}\\begin{bmatrix}${M[1][1]}&${-M[0][1]}\\\\${-M[1][0]}&${M[0][0]}\\end{bmatrix}\\)`}},
()=>{const A=[[qR(-3,3),qR(-3,3)],[qR(-3,3),qR(-3,3)]],B=[[qR(-3,3),qR(-3,3)],[qR(-3,3),qR(-3,3)]],i=qR(0,1),j=qR(0,1),v=A[i][0]*B[0][j]+A[i][1]*B[1][j];return{q:`\\(A=\\begin{bmatrix}${A[0][0]}&${A[0][1]}\\\\${A[1][0]}&${A[1][1]}\\end{bmatrix},B=\\begin{bmatrix}${B[0][0]}&${B[0][1]}\\\\${B[1][0]}&${B[1][1]}\\end{bmatrix}\\). \\((AB)_{${i+1}${j+1}}\\) = ?`,a:v,tol:0,sol:`${L('rândul','row')} ${i+1} ${L('din A · coloana','of A · column')} ${j+1} ${L('din B','of B')} = ${A[i][0]}·${B[0][j]} + ${A[i][1]}·${B[1][j]} = ${v}`}}
],
l10:[
()=>{const s=qP([2,3,0.5]),t=qP([30,45,60,90,120,180]),T=[qR(-5,5),qR(-5,5)],p=[qR(1,3),0],x=T[0]+s*p[0]*Math.cos(t*Dg);return{q:`M = T(${T})·R(${t}°)·S(${s}). ${L('Unde ajunge','Where does')} p = (${p}) ${L('? Coordonata x','go? Its x-coordinate')} = ?`,a:x,tol:0.01,sol:`S → (${s*p[0]}, 0), R → (${fm(s*p[0]*Math.cos(t*Dg))}, ${fm(s*p[0]*Math.sin(t*Dg))}), T → x = ${fm(x)}`}},
()=>{const s=qP([2,3,0.5,1.5]),t=qR(-170,170),a=s*Math.cos(t*Dg),b=s*Math.sin(t*Dg),w=qR(0,1);return{q:`TRS: m11 = ${fm(a)}, m21 = ${fm(b)}. ${w?L('Scara s','Scale s'):L('Unghiul θ (°)','Angle θ (°)')} = ?`,a:w?s:t,tol:w?0.01:0.1,sol:w?`\\(s=\\sqrt{m_{11}^2+m_{21}^2}\\approx${s}\\)`:`\\(\\theta=\\text{atan2}(m_{21},m_{11})\\approx${t}^\\circ\\)`}},
()=>{const C=[qR(1,6),qR(1,6)],t=qP([90,180,270]),P0=[C[0]+qR(1,3),C[1]],r=[P0[0]-C[0],P0[1]-C[1]],x=C[0]+r[0]*Math.cos(t*Dg)-r[1]*Math.sin(t*Dg),y=C[1]+r[0]*Math.sin(t*Dg)+r[1]*Math.cos(t*Dg);return{q:`${L('Rotește','Rotate')} P = (${P0}) ${L('în jurul lui','about')} C = (${C}) ${L('cu','by')} ${t}°. y = ?`,a:y,tol:0.01,sol:`T(C)·R(${t}°)·T(−C): P − C = (${r}) → ${L('rotit','rotated')} (${fm(x-C[0])}, ${fm(y-C[1])}) → + C = (${fm(x)}, ${fm(y)})`}}
],
l11:[
()=>{const P=[qR(0,8),qR(0,8)],f=qP([0,30,45,90,120,180]),d=qR(1,4),x=P[0]+d*Math.cos(f*Dg);return{q:`${L('Părinte','Parent')} ${L('la','at')} (${P}), ${L('rotit cu','rotated by')} φ = ${f}°. ${L('Copilul are offset local','The child has local offset')} (${d}, 0). x ${L('în lume','in the world')} = ?`,a:x,tol:0.01,sol:`\\(x=${P[0]}+${d}\\cos${f}^\\circ\\approx${fm(x)}\\)`}},
()=>{const a=qP([0,30,60,90]),b=qP([0,45,90,180]),d1=qR(3,6),d2=qR(1,2),y=d1*Math.sin(a*Dg)+d2*Math.sin((a+b)*Dg);return{q:`${L('Planetă la','Planet at')} R(${a}°)·T(${d1},0) ${L('față de soare (0,0); luna','from the sun (0,0); the moon at')} R(${b}°)·T(${d2},0) ${L('față de planetă','from the planet')}. y ${L('a lunii','of the moon')} = ?`,a:y,tol:0.01,sol:`\\(y=${d1}\\sin${a}^\\circ+${d2}\\sin(${a}^\\circ+${b}^\\circ)\\approx${fm(y)}\\)`}}
],
l12:[
()=>{const it=qP([['view transformation',1],['vertex shader',1],['per-vertex lighting',1],['perspective projection',1],['clipping against the frustum',1],['depth testing (z-buffer)',2],['texturing',2],['pixel shading',2],['triangle traversal',2],['collision detection',0],['player input',0],['physics update',0],['double buffering',3]]),ops=['Application','Geometry (3D)','Rasterizer (2D)','Display'];return{q:L(`În ce etapă a rendering pipeline-ului e <b>${it[0]}</b>?`,`Which rendering pipeline stage does <b>${it[0]}</b> belong to?`),mc:ops,ai:it[1],sol:L('Vârfuri / 3D → geometry · pixeli → rasterizer · logica jocului pe CPU → application · ecranul → display','Vertices / 3D → geometry · pixels → rasterizer · game logic on the CPU → application · the screen → display')}},
()=>{const z=qP([0.25,0.5,0.8,1.5,2,4]),ops=['zoom in','zoom out'];return{q:L(`Camera are scale <b>s = ${z}</b>. Zoom in sau zoom out?`,`The camera has scale <b>s = ${z}</b>. Zoom in or zoom out?`),mc:ops,ai:z<1?0:1,sol:L(`s ${z<1?'&lt; 1: camera window mai mic → totul apare mai mare → zoom in':'&gt; 1: camera window mai mare → vezi mai mult → zoom out'}`,`s ${z<1?'&lt; 1: smaller camera window → everything looks bigger → zoom in':'&gt; 1: bigger camera window → you see more → zoom out'}`)}},
()=>{const c=[qR(1,9)*10,qR(1,9)*10],sc=qP([0.5,1,2]),p=[c[0]+qR(1,12)*10,c[1]+qR(1,8)*10],x=(p[0]-c[0])/sc;return{q:L(`Camera în (${c}), θ = 0, s = ${sc}. Punctul (${p}) din lume apare pe ecran la x = ?`,`Camera at (${c}), θ = 0, s = ${sc}. The world point (${p}) appears on screen at x = ?`),a:x,tol:0.001,sol:`\\(x'=\\frac{${p[0]}-${c[0]}}{${sc}}=${fm(x)}\\)`}},
()=>{const t=qP([0,30,45,60,90]),c=[qR(1,6),qR(1,6)],v=-(c[0]*Math.cos(t*Dg)+c[1]*Math.sin(t*Dg));return{q:L(`Camera fără scalare în c = (${c}), rotită θ = ${t}°. Elementul V₁₃ (rândul 1, coloana 3) al view matrix?`,`Camera without scaling at c = (${c}), rotated θ = ${t}°. Entry V₁₃ (row 1, column 3) of the view matrix?`),a:v,tol:0.001,sol:`\\(V_{13}=-\\hat v_1\\cdot\\vec c=-(${c[0]}\\cos${t}^\\circ+${c[1]}\\sin${t}^\\circ)\\approx${fm(v)}\\)`}},
()=>{const d=qP([1,2,4]),x=qR(1,9),z=qP([2,4,5,8,10]),r=d*x/z;return{q:L(`Proiecție în perspectivă pe planul de la d = ${d}. Punctul are x = ${x}, z = ${z}. x′ = ?`,`Perspective projection onto the plane at d = ${d}. The point has x = ${x}, z = ${z}. x′ = ?`),a:r,tol:0.001,sol:`\\(x'=\\frac{d\\,x}{z}=\\frac{${d}\\cdot${x}}{${z}}=${fm(r)}\\)`}},
()=>{const ops=['S(1/s)·R(−θ)·T(−c)','T(−c)·R(−θ)·S(1/s)','T(c)·R(θ)·S(s)','R(−θ)·S(1/s)·T(c)'];return{q:L('Camera transformation e F = T(c)·R(θ)·S(s). Care e view transformation V?','The camera transformation is F = T(c)·R(θ)·S(s). Which one is the view transformation V?'),mc:ops,ai:0,sol:L('V = F⁻¹: ordinea se inversează și fiecare piesă se inversează.','V = F⁻¹: the order reverses and every piece is inverted.')}}
]};

/* ---------- state ---------- */
S.quiz=S.quiz||{hist:[],per:{}};
const TOPS=Object.keys(GEN);
function defaultSel(){const sel=new Set();try{TOPS.forEach(t=>{const o=S.obj||{};if(Object.keys(o).some(k=>k.startsWith(t+'-')&&o[k]))sel.add(t)});const st=S.st||{};Object.keys(st).forEach(id=>{if(st[id].lv>0)sel.add('l'+id.split('.')[0])})}catch(e){}if(!sel.size)['l0','l1','l2','l3'].forEach(t=>sel.add(t));return sel}
let Q=null;
const qm=e=>{try{renderMathInElement(e,{delimiters:[{left:'\\[',right:'\\]',display:true},{left:'\\(',right:'\\)',display:false}],throwOnError:false})}catch(_){}};
function levelBar(t){const p=S.quiz.per[t];if(!p||!p.n)return'<span class="qlv none">'+L('netestat','not tested')+'</span>';const r=p.ok/p.n,lab=r>=0.85?L('stăpânit','solid'):r>=0.6?L('aproape','almost'):r>=0.35?L('nesigur','shaky'):L('de lucrat','needs work');return'<span class="qlv"><i><s style="width:'+Math.round(r*100)+'%"></s></i> '+Math.round(r*100)+'% · '+lab+' <small>('+p.ok+'/'+p.n+')</small></span>'}
function home(){const sel=defaultSel();
  QB.innerHTML='<div class="qtop"><b>'+L('Alege capitolele','Pick the chapters')+'</b> <button class="btn2" id="qall">'+L('toate','all')+'</button> <button class="btn2" id="qnone">'+L('niciunul','none')+'</button></div>'+
  '<table class="qtab"><tr><th></th><th>'+L('Capitol','Chapter')+'</th><th>'+L('Nivelul tău','Your level')+'</th></tr>'+TOPS.map(t=>'<tr><td><input type="checkbox" class="qsel" value="'+t+'"'+(sel.has(t)?' checked':'')+'></td><td><a href="#'+t+'">'+t.slice(1)+' · '+TOP[t]+'</a></td><td>'+levelBar(t)+'</td></tr>').join('')+'</table>'+
  '<p class="row"><button class="chk" id="qmaster">🎯 '+L('Stăpânește formulele: recunoaște + aplică','Master the formulas: recognise + apply')+'</button></p><p class="row"><button class="chk" id="qfast">⚡ '+L('Test rapid: 10 întrebări','Quick check: 10 questions')+'</button> <button class="chk" id="qmock">⏱ '+L('Mini-examen: 12 întrebări, 25 min','Mini exam: 12 questions, 25 min')+'</button></p>'+
  '<p class="hint">'+L('Stăpânește: primești o situație fără numele formulei; întâi alegi formula, apoi o aplici. Fiecare formulă revine până o nimerești de 3 ori la rând (capitolele 1–5 deocamdată). ','Master: you get a situation without the formula’s name; first pick the formula, then apply it. Each formula keeps coming back until you get it right 3 times in a row (chapters 1–5 for now). ')+L('Rapid: vezi imediat dacă e corect și soluția. Mini-examen: ca la examen, rezultatele doar la final. Numerele se generează nou de fiecare dată. Poți scrie fracții, √, pi (ex: 3/4, sqrt(2)/2, 3pi/4).','Quick: you see right away whether it is right, plus the solution. Mini exam: like the real one, results only at the end. The numbers are new every time. You can type fractions, √ and pi (e.g. 3/4, sqrt(2)/2, 3pi/4).')+'</p>'+
  (S.quiz.hist.length?'<p><b>'+L('Ultimele încercări','Recent attempts')+':</b> '+S.quiz.hist.slice(-6).reverse().map(h=>h.d+' '+(h.m==='mock'?'⏱':'⚡')+' '+h.s+'/'+h.n).join(' · ')+'</p>':'');
  const cs=()=>[...QB.querySelectorAll('.qsel')];$('qall').onclick=()=>cs().forEach(c=>c.checked=true);$('qnone').onclick=()=>cs().forEach(c=>c.checked=false);
  const go=m=>{const ts=cs().filter(c=>c.checked).map(c=>c.value);if(!ts.length){alertTxt();return}start(m,ts)};$('qfast').onclick=()=>go('fast');$('qmaster').onclick=()=>{const ts=cs().filter(c=>c.checked).map(c=>c.value);if(!ts.length){alertTxt();return}masterStart(ts)};$('qmock').onclick=()=>go('mock')}
function alertTxt(){const h=QB.querySelector('.hint');if(h)h.innerHTML='<b style="color:var(--red)">'+L('Alege cel puțin un capitol.','Pick at least one chapter.')+'</b>'}
function start(m,ts){const n=m==='mock'?12:10,qs=[];const pool=ts.slice();for(let i=0;i<n;i++){const t=pool[i%pool.length],g=qP(GEN[t]);let q;try{q=g()}catch(e){q=GEN[t][0]()}q.t=t;qs.push(q)}qs.sort(()=>Math.random()-0.5);
  Q={m,qs,i:0,res:[],t0:Date.now(),lim:m==='mock'?25*60:0};show()}
function timerTxt(){if(!Q||!Q.lim)return'';const r=Math.max(0,Q.lim-Math.floor((Date.now()-Q.t0)/1000));return' · ⏱ '+Math.floor(r/60)+':'+String(r%60).padStart(2,'0')}
let tick=null;
function show(){const q=Q.qs[Q.i];clearInterval(tick);
  QB.innerHTML='<div class="qcard"><div class="qhead"><span>'+(Q.i+1)+' / '+Q.qs.length+'</span><span class="qtag">'+q.t.slice(1)+' · '+TOP[q.t]+'</span><span id="qtime">'+timerTxt()+'</span></div><div class="qq">'+q.q+'</div>'+
  (q.mc?'<div class="qmc">'+q.mc.map((o,k)=>'<label><input type="radio" name="qmc" value="'+k+'"> '+o+'</label>').join('')+'</div>':'<div class="ans"><label>'+L('Răspuns','Answer')+'<input id="qin" autocomplete="off" inputmode="decimal"></label></div>')+
  '<p class="row"><button class="chk" id="qok">'+(Q.m==='fast'?L('Verifică','Check'):L('Următoarea','Next'))+'</button> <button class="btn2" id="qskip">'+L('Nu știu','Don’t know')+'</button> <button class="btn2" id="qquit">'+L('Ieși','Quit')+'</button></p><div id="qfb"></div></div>';
  qm(QB);const inp=$('qin');if(inp){inp.focus();inp.addEventListener('keydown',e=>{if(e.key==='Enter')$('qok').click()})}
  $('qok').onclick=()=>answer(false);$('qskip').onclick=()=>answer(true);$('qquit').onclick=()=>{clearInterval(tick);Q=null;home();qm(QB)};
  if(Q.lim)tick=setInterval(()=>{const el2=$('qtime');if(el2)el2.textContent=timerTxt();if(Date.now()-Q.t0>Q.lim*1000){clearInterval(tick);while(Q.res.length<Q.qs.length)Q.res.push({ok:false,given:'—'});finish()}},1000)}
function grade(q,skip){if(skip)return{ok:false,given:L('(sărit)','(skipped)')};if(q.mc){const r=QB.querySelector('input[name=qmc]:checked');if(!r)return null;const k=+r.value;return{ok:k===q.ai,given:q.mc[k]}}
  const s=($('qin').value||'').trim();if(!s)return null;const v=evalx(s);if(!isFinite(v))return{ok:false,given:s,bad:true};const tol=Math.max(q.tol||0,Math.abs(q.a)*0.002,1e-9);return{ok:Math.abs(v-q.a)<=tol,given:s}}
function answer(skip){const q=Q.qs[Q.i];if(Q.locked){next();return}const g=grade(q,skip);if(!g){$('qfb').innerHTML='<p class="hint">'+L('Scrie un răspuns sau apasă „Nu știu”.','Type an answer or press “Don’t know”.')+'</p>';return}
  if(g.bad){$('qfb').innerHTML='<p class="hint">'+L('Nu pot citi răspunsul. Exemple: 2.5, 3/4, sqrt(3)/2, 3pi/4.','I can’t read that answer. Examples: 2.5, 3/4, sqrt(3)/2, 3pi/4.')+'</p>';return}
  Q.res[Q.i]=g;if(Q.m==='fast'){Q.locked=true;const ans=q.mc?q.mc[q.ai]:fm(q.a);$('qfb').innerHTML='<div class="qsol '+(g.ok?'ok':'no')+'"><b>'+(g.ok?L('Corect!','Correct!'):L('Greșit.','Wrong.')+' '+L('Răspuns','Answer')+': '+ans)+'</b><br>'+q.sol+'</div>';$('qok').textContent=L('Următoarea →','Next →');$('qskip').hidden=true;qm($('qfb'));$('qok').focus()}else next()}
function next(){Q.locked=false;Q.i++;if(Q.i>=Q.qs.length)finish();else show()}
function finish(){clearInterval(tick);const per={};Q.qs.forEach((q,i)=>{const r=Q.res[i]||{ok:false};per[q.t]=per[q.t]||{ok:0,n:0};per[q.t].n++;if(r.ok)per[q.t].ok++});
  Object.keys(per).forEach(t=>{const a=S.quiz.per[t]||{ok:0,n:0};a.ok+=per[t].ok;a.n+=per[t].n;S.quiz.per[t]=a});const sc=Q.res.filter(r=>r&&r.ok).length,d=new Date();
  S.quiz.hist.push({d:d.getDate()+'.'+(d.getMonth()+1),m:Q.m,s:sc,n:Q.qs.length});S.quiz.hist=S.quiz.hist.slice(-30);save();
  const weak=Object.keys(per).filter(t=>per[t].ok/per[t].n<0.6),pct=Math.round(100*sc/Q.qs.length);
  let h='<div class="qcard"><h3 style="margin-top:0;border:0">'+sc+' / '+Q.qs.length+' · '+pct+'%</h3><p><b>'+(pct>=85?L('Excelent. Treci mai departe.','Excellent. Move on.'):pct>=60?L('Bine, dar mai sunt găuri.','Good, but there are still gaps.'):L('Mai e de lucrat. Uite exact unde:','Needs work. Here is exactly where:'))+'</b></p>';
  h+='<table class="qtab"><tr><th>'+L('Capitol','Chapter')+'</th><th>'+L('Acum','This time')+'</th><th>'+L('Total','Overall')+'</th></tr>'+Object.keys(per).map(t=>'<tr><td><a href="#'+t+'">'+t.slice(1)+' · '+TOP[t]+'</a></td><td>'+per[t].ok+'/'+per[t].n+'</td><td>'+levelBar(t)+'</td></tr>').join('')+'</table>';
  if(weak.length)h+='<p class="btw">'+L('Recitește ','Re-read ')+weak.map(t=>'<a href="#'+t+'">'+L('lecția ','lesson ')+t.slice(1)+'</a>'+(TK2[t]?L(' (și ticketele Studio ',' (and Studio tickets ')+TK2[t]+')':'')).join(', ')+L(', apoi refă testul doar pe ele.',', then redo the check on just those.')+'</p>';
  h+='<h4>'+L('Toate întrebările','All questions')+'</h4>'+Q.qs.map((q,i)=>{const r=Q.res[i]||{ok:false,given:'—'};return'<div class="qrev '+(r.ok?'ok':'no')+'"><div>'+(i+1)+'. '+q.q+'</div><div>'+L('Tu','You')+': '+(r.given||'—')+' · '+L('corect','correct')+': '+(q.mc?q.mc[q.ai]:fm(q.a))+'</div><div class="hint">'+q.sol+'</div></div>'}).join('');
  h+='<p class="row"><button class="chk" id="qagain">'+L('Încă unul','Another one')+'</button> <button class="btn2" id="qhome">'+L('Înapoi la capitole','Back to chapters')+'</button></p></div>';
  const ts=[...new Set(Q.qs.map(q=>q.t))],m=Q.m;QB.innerHTML=h;qm(QB);$('qagain').onclick=()=>start(m,weak.length?weak:ts);$('qhome').onclick=()=>{Q=null;home();qm(QB)};Q=null;window.scrollTo(0,QB.offsetTop-20)}

/* ---------- MASTER MODE: recognise the formula, then apply it ---------- */
const sinD=x=>Math.sin(x*Dg),cosD=x=>Math.cos(x*Dg);
const FX=[
{id:'pyth',t:'l1',tex:'c=\\sqrt{a^2+b^2}',g:()=>{const p=qP([[6,8],[5,12],[9,12],[8,15],[7,24],[3,7]]),c=Math.hypot(...p);return{q:L(`O dronă zboară ${p[0]} m spre est, apoi ${p[1]} m spre nord. La ce distanță (în linie dreaptă) e de punctul de plecare?`,`A drone flies ${p[0]} m east, then ${p[1]} m north. How far is it from the start, in a straight line?`),a:c,tol:0.01,sol:`\\(\\sqrt{${p[0]}^2+${p[1]}^2}\\approx${fm(c)}\\)`}}},
{id:'asin',t:'l1',tex:'\\alpha=\\arcsin\\frac{\\text{opp}}{\\text{hyp}}',g:()=>{const h=qR(6,12),o=qR(2,h-1),a=Math.asin(o/h)/Dg;return{q:L(`O scară de ${h} m sprijinită de perete ajunge la ${o} m înălțime. Ce unghi face cu solul? (°)`,`A ${h} m ladder leans on a wall and reaches ${o} m high. What angle does it make with the ground? (°)`),a,tol:0.05,sol:`\\(\\arcsin\\frac{${o}}{${h}}\\approx${fm(a,2)}^\\circ\\)`}}},
{id:'atan',t:'l1',tex:'\\alpha=\\arctan\\frac{\\text{opp}}{\\text{adj}}',g:()=>{const r=qR(1,4),d=qR(5,15),a=Math.atan(r/d)/Dg;return{q:L(`O rampă urcă ${r} m pe o distanță orizontală de ${d} m. Unghiul rampei? (°)`,`A ramp rises ${r} m over a horizontal distance of ${d} m. The ramp angle? (°)`),a,tol:0.05,sol:`\\(\\arctan\\frac{${r}}{${d}}\\approx${fm(a,2)}^\\circ\\)`}}},
{id:'sines',t:'l1',tex:'\\frac{a}{\\sin\\alpha}=\\frac{b}{\\sin\\beta}',g:()=>{const al=qR(30,60),be=qR(50,85),a=qR(6,15),b=a*sinD(be)/sinD(al);return{q:L(`Într-un triunghi, două unghiuri sunt ${al}° și ${be}°. Latura opusă unghiului de ${al}° are ${a}. Cât are latura opusă unghiului de ${be}°?`,`In a triangle two angles are ${al}° and ${be}°. The side opposite the ${al}° angle is ${a}. How long is the side opposite the ${be}° angle?`),a:b,tol:0.01,sol:`\\(b=\\frac{${a}\\sin${be}^\\circ}{\\sin${al}^\\circ}\\approx${fm(b)}\\)`}}},
{id:'cosines',t:'l1',tex:'c^2=a^2+b^2-2ab\\cos\\gamma',g:()=>{const a=qR(3,9),b=qR(3,9),g=qR(70,150),c=Math.sqrt(a*a+b*b-2*a*b*cosD(g));return{q:L(`Un camion merge ${a} km, virează, apoi merge ${b} km. Unghiul dintre cele două drumuri, la viraj, e ${g}°. Cât de departe e de bază?`,`A truck drives ${a} km, turns, then drives ${b} km. The angle between the two roads at the turn is ${g}°. How far is it from base?`),a:c,tol:0.01,sol:`\\(\\sqrt{${a}^2+${b}^2-2\\cdot${a}\\cdot${b}\\cos${g}^\\circ}\\approx${fm(c)}\\)`}}},
{id:'cosang',t:'l1',tex:'\\cos\\gamma=\\frac{a^2+b^2-c^2}{2ab}',g:()=>{let a,b,c;do{a=qR(4,10);b=qR(4,10);c=qR(4,12)}while(c>=a+b||a>=b+c||b>=a+c);const g=Math.acos((a*a+b*b-c*c)/(2*a*b))/Dg;return{q:L(`Un triunghi are laturile ${a}, ${b} și ${c}. Cât e unghiul opus laturii ${c}? (°)`,`A triangle has sides ${a}, ${b} and ${c}. What is the angle opposite the side ${c}? (°)`),a:g,tol:0.05,sol:`\\(\\arccos\\frac{${a}^2+${b}^2-${c}^2}{2\\cdot${a}\\cdot${b}}\\approx${fm(g,2)}^\\circ\\)`}}},
{id:'area',t:'l1',tex:'A=\\tfrac12ab\\sin\\gamma',g:()=>{const a=qR(10,40),b=qR(10,40),g=qR(30,120),A=a*b*sinD(g)/2;return{q:L(`Un câmp are două laturi de ${a} m și ${b} m care se întâlnesc sub ${g}°. Aria câmpului?`,`A field has two sides of ${a} m and ${b} m meeting at ${g}°. The area of the field?`),a:A,tol:0.05,sol:`\\(\\tfrac12\\cdot${a}\\cdot${b}\\sin${g}^\\circ\\approx${fm(A)}\\)`}}},
{id:'rad',t:'l1',tex:'x_{rad}=x_{deg}\\cdot\\frac{\\pi}{180}',g:()=>{const d=qP([20,75,135,210,300]);return{q:L(`Turela se rotește ${d}°. Cât e asta în radiani?`,`The turret turns ${d}°. How much is that in radians?`),a:d*Dg,tol:0.001,sol:`\\(${d}\\cdot\\frac{\\pi}{180}\\approx${fm(d*Dg)}\\)`}}},
{id:'polar',t:'l2',tex:'(x,y)=(r\\cos\\theta,\;r\\sin\\theta)',g:()=>{const r=qR(2,5),t=qP([30,60,120,150,210,300]),y=r*sinD(t);return{q:L(`Țeava are lungimea ${r} și e rotită ${t}° față de est. Tancul e în origine. Ce y are vârful țevii?`,`The barrel is ${r} long and rotated ${t}° from east. The tank is at the origin. What is the y of the barrel tip?`),a:y,tol:0.01,sol:`\\(${r}\\sin${t}^\\circ\\approx${fm(y)}\\)`}}},
{id:'rot',t:'l2',tex:"x'=x\\cos\\beta-y\\sin\\beta",g:()=>{const x=qR(1,5),y=qR(-3,3),b=qP([30,45,90,120,180]),xn=x*cosD(b)-y*sinD(b);return{q:L(`Drona e în (${x}, ${y}) față de bază și se rotește ${b}° în sens trigonometric în jurul bazei. Noul x?`,`The drone is at (${x}, ${y}) relative to base and rotates ${b}° counterclockwise about the base. New x?`),a:xn,tol:0.01,sol:`\\(${x}\\cos${b}^\\circ-(${y})\\sin${b}^\\circ\\approx${fm(xn)}\\)`}}},
{id:'atan2',t:'l2',tex:'\\theta=\\text{atan2}(\\Delta y,\\Delta x)',g:()=>{let x,y;do{x=qR(-6,6);y=qR(-6,6)}while(!x||!y||x>0);let a=Math.atan2(y,x)/Dg;if(a<0)a+=360;return{q:L(`Inamicul e la Δx = ${x}, Δy = ${y} față de tine. Spre ce direcție trebuie să ochești, între 0° și 360°?`,`The enemy is at Δx = ${x}, Δy = ${y} from you. Which heading do you aim at, between 0° and 360°?`),a,tol:0.05,sol:`atan2(${y}, ${x}) → ${fm(a,2)}° (${L('Δx < 0, arctan simplu ar da','Δx < 0, plain arctan would give')} ${fm(Math.atan(y/x)/Dg,2)}°)`}}},
{id:'amp',t:'l3',tex:'r=\\frac{\\max-\\min}{2},\;c=\\frac{\\max+\\min}{2}',g:()=>{const mn=qR(1,4),mx=mn+qP([2,4,6]),w=qR(0,1);return{q:L(`O platformă urcă și coboară între ${mn} m și ${mx} m. ${w?'Amplitudinea':'Înălțimea de mijloc'}?`,`A platform bobs between ${mn} m and ${mx} m. ${w?'The amplitude':'The middle height'}?`),a:w?(mx-mn)/2:(mx+mn)/2,tol:0.001,sol:w?`\\(\\frac{${mx}-${mn}}{2}=${(mx-mn)/2}\\)`:`\\(\\frac{${mx}+${mn}}{2}=${(mx+mn)/2}\\)`}}},
{id:'omega',t:'l3',tex:'\\omega=\\frac{2\\pi}{T}',g:()=>{const T=qP([2,3,4,6,8]);return{q:L(`Platforma face o oscilație completă în ${T} s. Cât e ω?`,`The platform does one full swing in ${T} s. What is ω?`),a:2*Math.PI/T,tol:0.001,sol:`\\(\\frac{2\\pi}{${T}}\\approx${fm(2*Math.PI/T)}\\)`}}},
{id:'phase',t:'l3',tex:'\\theta=-\\omega t_0',g:()=>{const w=qP([1,2,3]),t0=qP([0.5,1,1.5]);return{q:L(`ω = ${w}. Graficul trece prin linia de mijloc urcând la t = ${t0}. Faza θ?`,`ω = ${w}. The graph crosses the midline going up at t = ${t0}. The phase θ?`),a:-w*t0,tol:0.001,sol:`\\(-${w}\\cdot${t0}=${-w*t0}\\)`}}},
{id:'sinval',t:'l3',tex:'y(t)=r\\sin(\\omega t+\\theta)+c',g:()=>{const r=qR(1,3),w=qP([1,2]),c=qR(3,6),t=qR(1,3),y=r*Math.sin(w*t)+c;return{q:L(`Platforma: r = ${r}, ω = ${w}, θ = 0, c = ${c}. La ce înălțime e la t = ${t} s?`,`Platform: r = ${r}, ω = ${w}, θ = 0, c = ${c}. How high is it at t = ${t} s?`),a:y,tol:0.01,sol:`\\(${r}\\sin(${w*t})+${c}\\approx${fm(y)}\\)`}}},
{id:'norm',t:'l4',tex:'\\|\\vec v\\|=\\sqrt{v_x^2+v_y^2}',g:()=>{const v=qP([[-5,12],[8,-6],[-9,-12],[7,24]]);return{q:L(`Cercetașul s-a deplasat cu (${v}). Ce distanță a parcurs în linie dreaptă?`,`The scout moved by (${v}). How far did it go in a straight line?`),a:Math.hypot(...v),tol:0.01,sol:`\\(\\sqrt{${v[0]}^2+${v[1]}^2}=${Math.hypot(...v)}\\)`}}},
{id:'unit',t:'l4',tex:'\\hat v=\\frac{\\vec v}{\\|\\vec v\\|}',g:()=>{const v=qP([[3,-4],[-6,8],[5,12],[-8,-6]]),m=Math.hypot(...v);return{q:L(`Direcția spre țintă e (${v}). Racheta are nevoie de direcția de lungime 1. Componenta x?`,`The direction to the target is (${v}). The missile needs it with length 1. Its x-component?`),a:v[0]/m,tol:0.001,sol:`\\(\\frac{${v[0]}}{${m}}=${fm(v[0]/m)}\\)`}}},
{id:'lerp',t:'l4',tex:'P=A+t(B-A)',g:()=>{const A=[qR(0,4),qR(0,4)],B=[qR(6,12),qR(4,9)],t=qP([0.25,0.5,0.75,0.2]),x=A[0]+t*(B[0]-A[0]);return{q:L(`Camera pleacă din (${A}) spre (${B}). Unde e (x) după ce a parcurs ${t*100}% din drum?`,`The camera goes from (${A}) towards (${B}). Where is it (x) after ${t*100}% of the way?`),a:x,tol:0.001,sol:`\\(${A[0]}+${t}(${B[0]}-${A[0]})=${fm(x)}\\)`}}},
{id:'ttop',t:'l5',tex:'t_{top}=\\frac{v_0\\sin\\alpha}{g}',g:()=>{const v=qR(10,30),a=qR(25,70),t=v*sinD(a)/G9q;return{q:L(`Un obuz pleacă cu ${v} m/s la ${a}° deasupra orizontalei (g = 9.81). După cât timp ajunge în vârf?`,`A shell leaves at ${v} m/s, ${a}° above horizontal (g = 9.81). When does it reach the top?`),a:t,tol:0.01,sol:`\\(\\frac{${v}\\sin${a}^\\circ}{9.81}\\approx${fm(t)}\\) s`}}},
{id:'ymax',t:'l5',tex:'y_{max}=\\frac{(v_0\\sin\\alpha)^2}{2g}',g:()=>{const v=qR(10,30),a=qR(25,70),y=sq(v*sinD(a))/(2*G9q);return{q:L(`Un obuz pleacă cu ${v} m/s la ${a}° (g = 9.81). Cât de sus urcă?`,`A shell leaves at ${v} m/s at ${a}° (g = 9.81). How high does it go?`),a:y,tol:0.02,sol:`\\(\\frac{(${v}\\sin${a}^\\circ)^2}{2\\cdot9.81}\\approx${fm(y)}\\) m`}}},
{id:'range',t:'l5',tex:'R=v_0\\cos\\alpha\\cdot\\frac{2v_0\\sin\\alpha}{g}',g:()=>{const v=qR(10,30),a=qR(25,70),R=v*v*Math.sin(2*a*Dg)/G9q;return{q:L(`Un obuz pleacă cu ${v} m/s la ${a}°, pe teren plat (g = 9.81). La ce distanță cade?`,`A shell leaves at ${v} m/s at ${a}°, on flat ground (g = 9.81). How far away does it land?`),a:R,tol:0.05,sol:`\\(${v}\\cos${a}^\\circ\\cdot\\frac{2\\cdot${v}\\sin${a}^\\circ}{9.81}\\approx${fm(R)}\\) m`}}},
{id:'vat',t:'l5',tex:'v=v_0+at',g:()=>{if(Math.random()<0.5){const v=qR(0,10),a=qP([1,2,3]),t=qR(2,6);return{q:L(`O mașină merge cu ${v} m/s și accelerează cu ${a} m/s² timp de ${t} s. Ce viteză are?`,`A car going ${v} m/s accelerates at ${a} m/s² for ${t} s. Its speed?`),a:v+a*t,tol:0.001,sol:`\\(${v}+${a}\\cdot${t}=${v+a*t}\\)`}}const v=qR(10,30),a=-qP([2,4,5]);return{q:L(`Tancul merge cu ${v} m/s și frânează cu ${a} m/s². În cât timp se oprește?`,`The tank goes ${v} m/s and brakes at ${a} m/s². How long until it stops?`),a:-v/a,tol:0.01,sol:`\\(0=${v}+(${a})t\\Rightarrow t=${fm(-v/a)}\\) s`}}},
{id:'xat',t:'l5',tex:'x=v_0t+\\tfrac12at^2',g:()=>{const v=qR(0,10),a=qP([1,2,3]),t=qR(2,6),x=v*t+a*t*t/2;return{q:L(`O mașină pleacă cu ${v} m/s și accelerează cu ${a} m/s². Ce distanță parcurge în ${t} s?`,`A car starts at ${v} m/s and accelerates at ${a} m/s². How far does it go in ${t} s?`),a:x,tol:0.01,sol:`\\(${v}\\cdot${t}+\\tfrac12\\cdot${a}\\cdot${t}^2=${fm(x)}\\)`}}},
{id:'timeless',t:'l5',tex:'v^2=v_0^2+2a\\Delta x',g:()=>{const v=qR(10,30),a=-qP([2,3,4,5]);if(Math.random()<0.5){const d=-v*v/(2*a);return{q:L(`Tancul merge cu ${v} m/s și frânează cu ${a} m/s². Pe ce distanță se oprește?`,`The tank goes ${v} m/s and brakes at ${a} m/s². Over what distance does it stop?`),a:d,tol:0.01,sol:`\\(0=${v}^2+2(${a})\\Delta x\\Rightarrow\\Delta x=${fm(d)}\\) m`}}const d=Math.round(-v*v/(2*a)*0.5),vv=Math.sqrt(v*v+2*a*d);return{q:L(`Tancul merge cu ${v} m/s și frânează cu ${a} m/s². Ce viteză mai are după ${d} m?`,`The tank goes ${v} m/s and brakes at ${a} m/s². How fast is it after ${d} m?`),a:vv,tol:0.01,sol:`\\(v=\\sqrt{${v}^2+2(${a})(${d})}\\approx${fm(vv)}\\)`}}},
{id:'dotang',t:'l6',tex:'\\theta=\\arccos\\frac{\\vec a\\cdot\\vec b}{\\|\\vec a\\|\\|\\vec b\\|}',g:()=>{const a=[qR(1,6),qR(-3,5)],b=[qR(-4,5),qR(1,6)],t=Math.acos((a[0]*b[0]+a[1]*b[1])/Math.hypot(...a)/Math.hypot(...b))/Dg;return{q:L(`Tancul privește în direcția (${a}), inamicul e în direcția (${b}). Ce unghi e între ele? (°)`,`The tank faces (${a}), the enemy is in direction (${b}). What angle is between them? (°)`),a:t,tol:0.05,sol:`\\(\\arccos\\frac{${a[0]*b[0]+a[1]*b[1]}}{\\sqrt{${a[0]**2+a[1]**2}}\\sqrt{${b[0]**2+b[1]**2}}}\\approx${fm(t,2)}^\\circ\\)`}}},
{id:'triarea',t:'l7',tex:'A=\\tfrac12\\|\\vec{AB}\\times\\vec{AC}\\|',g:()=>{const u=[qR(1,5),qR(0,3),qR(0,2)],v=[qR(0,2),qR(1,5),qR(0,3)],c=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],A=Math.hypot(...c)/2;return{q:L(`Un triunghi din mesh-ul jocului are laturile AB = (${u}) și AC = (${v}). Ce arie are?`,`A triangle of the game mesh has edges AB = (${u}) and AC = (${v}). Its area?`),a:A,tol:0.01,sol:`\\(\\vec{AB}\\times\\vec{AC}=(${c})\\), \\(A=\\tfrac12\\|\\ldots\\|\\approx${fm(A)}\\)`}}},
{id:'incline',t:'l8',tex:'F_\\parallel=mg\\sin\\theta',g:()=>{const m=qR(2,20),t=qR(10,45),F=m*9.81*Math.sin(t*Dg);return{q:L(`O ladă de ${m} kg stă pe o rampă de ${t}° (fără frecare, g = 9.81). Ce forță o trage în jos pe rampă? (N)`,`A ${m} kg crate sits on a ${t}° ramp (no friction, g = 9.81). What force pulls it down the ramp? (N)`),a:F,tol:0.05,sol:`\\(${m}\\cdot9.81\\sin${t}^\\circ\\approx${fm(F,2)}\\) N`}}},
{id:'det2',t:'l9',tex:'\\det\\begin{bmatrix}a&b\\\\c&d\\end{bmatrix}=ad-bc',g:()=>{const a=qR(-4,6),b=qR(-4,6),c=qR(-4,6),d=qR(-4,6);return{q:L(`Sprite-ul e deformat de matricea [[${a}, ${b}], [${c}, ${d}]]. De câte ori se schimbă aria (cu semn)?`,`The sprite is warped by the matrix [[${a}, ${b}], [${c}, ${d}]]. By what factor does the area change (signed)?`),a:a*d-b*c,tol:0.001,sol:`\\(${a}\\cdot${d}-${b}\\cdot${c}=${a*d-b*c}\\)`}}},
{id:'trsimg',t:'l10',tex:'T(t)\\,R(\\theta)\\,S(s)\\,\\vec p',g:()=>{const t=[qR(-5,5),qR(-5,5)],th=qP([0,90,180,270,30,60]),sc=qP([1,2,3]),p=[qR(1,3),qR(0,2)],x=t[0]+sc*(p[0]*Math.cos(th*Dg)-p[1]*Math.sin(th*Dg));return{q:L(`Un vârf (${p}) al sprite-ului e scalat cu ${sc}, rotit ${th}°, apoi mutat cu (${t}). x final?`,`A sprite vertex (${p}) is scaled by ${sc}, rotated ${th}°, then moved by (${t}). Final x?`),a:x,tol:0.01,sol:`\\(x=${t[0]}+${sc}(${p[0]}\\cos${th}^\\circ-${p[1]}\\sin${th}^\\circ)\\approx${fm(x)}\\)`}}},
{id:'sxcol',t:'l10',tex:'s_x=\\sqrt{m_{11}^2+m_{21}^2}',g:()=>{const sc=qP([2,3,0.5,4]),th=qP([30,45,60,120]),a=sc*Math.cos(th*Dg),b=sc*Math.sin(th*Dg);return{q:L(`O matrice TRS are prima coloană (${fm(a)}, ${fm(b)}, 0). Ce scale orizontal s_x are?`,`A TRS matrix has first column (${fm(a)}, ${fm(b)}, 0). What horizontal scale s_x does it have?`),a:sc,tol:0.01,sol:`\\(\\sqrt{${fm(a)}^2+${fm(b)}^2}=${sc}\\)`}}},
{id:'orbit',t:'l11',tex:'R(\\alpha)\\,T(d,0)\\to(d\\cos\\alpha,\\,d\\sin\\alpha)',g:()=>{const d=qR(3,12),a=qR(10,350),y=d*Math.sin(a*Dg);return{q:L(`O lună orbitează la distanța ${d}, unghiul curent ${a}°. Ce y are față de planetă?`,`A moon orbits at distance ${d}, current angle ${a}°. Its y relative to the planet?`),a:y,tol:0.01,sol:`\\(${d}\\sin${a}^\\circ\\approx${fm(y)}\\)`}}},
{id:'viewpt',t:'l12',tex:"\\vec p\\,'=\\tfrac1s\\,R(-\\theta)(\\vec p-\\vec c)",g:()=>{const c=[qR(1,9)*10,qR(1,9)*10],sc=qP([0.5,2]),p=[c[0]+qR(1,10)*10,c[1]+qR(1,8)*10],y=(p[1]-c[1])/sc;return{q:L(`Camera e în (${c}), fără rotație, cu s = ${sc}. Inamicul e în (${p}) în lume. La ce y apare pe ecran?`,`The camera is at (${c}), no rotation, s = ${sc}. The enemy is at (${p}) in the world. At what y does it appear on screen?`),a:y,tol:0.001,sol:`\\(y'=\\frac{${p[1]}-${c[1]}}{${sc}}=${fm(y)}\\)`}}},
{id:'vcol',t:'l12',tex:'V_{13}=-\\hat v_1\\cdot\\vec c',g:()=>{const t=qP([30,45,60,90]),c=[qR(1,6),qR(1,6)],v=-(c[0]*Math.cos(t*Dg)+c[1]*Math.sin(t*Dg));return{q:L(`Camera fără zoom e în (${c}), rotită ${t}°. Primul element din a treia coloană a view matrix?`,`An unzoomed camera is at (${c}), rotated ${t}°. The first entry of the view matrix’s third column?`),a:v,tol:0.001,sol:`\\(-(${c[0]}\\cos${t}^\\circ+${c[1]}\\sin${t}^\\circ)\\approx${fm(v)}\\)`}}},
{id:'persp',t:'l12',tex:"x'=\\frac{d\\,x}{z}",g:()=>{const d=qP([1,2,5]),x=qR(2,9),z=qP([4,5,10,20]),r=d*x/z;return{q:L(`Un copac la adâncimea z = ${z}, la x = ${x}, e proiectat pe un ecran la distanța ${d} de cameră. x pe ecran?`,`A tree at depth z = ${z}, at x = ${x}, is projected onto a screen at distance ${d} from the camera. x on screen?`),a:r,tol:0.001,sol:`\\(\\frac{${d}\\cdot${x}}{${z}}=${fm(r)}\\)`}}},
{id:'zoomw',t:'l12',tex:'w_{screen}=\\frac{w}{s}',g:()=>{const w=qR(2,12)*5,sc=qP([0.25,0.5,2,4]),r=w/sc;return{q:L(`Un pod are lățimea ${w} în lume. Camera are s = ${sc}. Cât de lat apare pe ecran?`,`A bridge is ${w} wide in the world. The camera has s = ${sc}. How wide does it look on screen?`),a:r,tol:0.001,sol:`\\(\\frac{${w}}{${sc}}=${fm(r)}\\)`}}}
];
S.quiz.mast=S.quiz.mast||{};
const NEED=3;
const mst=id=>S.quiz.mast[id]||(S.quiz.mast[id]={s:0,n:0,ok:0});
let MQ=null;
function masterStart(ts){const fs=FX.filter(f=>ts.includes(f.t));if(!fs.length){alertTxt();return}MQ={fs,cur:null,step:0};masterNext()}
function masterNext(){const fs=MQ.fs,left=fs.filter(f=>mst(f.id).s<NEED);if(!left.length){masterDone();return}
  const minS=Math.min(...left.map(f=>mst(f.id).s)),pool=left.filter(f=>mst(f.id).s===minS&&f!==MQ.last);const f=qP(pool.length?pool:left);MQ.last=f;
  const q=f.g(),others=FX.filter(x=>x.id!==f.id),same=others.filter(x=>x.t===f.t).sort(()=>Math.random()-0.5),rest=others.filter(x=>x.t!==f.t).sort(()=>Math.random()-0.5),opts=[f,...same.slice(0,2),...rest].slice(0,4).sort(()=>Math.random()-0.5);
  MQ.cur={f,q,opts,step:0,fok:false};masterShow()}
function masterBar(){const fs=MQ.fs,d=fs.filter(f=>mst(f.id).s>=NEED).length;return'<div class="qhead"><span>🎯 '+L('Stăpânite','Mastered')+': '+d+' / '+fs.length+'</span><span class="qlv"><i><s style="width:'+Math.round(100*d/fs.length)+'%"></s></i></span><span class="qtag">'+MQ.cur.f.t.slice(1)+' · '+TOP[MQ.cur.f.t]+'</span><span>'+'●'.repeat(mst(MQ.cur.f.id).s)+'○'.repeat(Math.max(0,NEED-mst(MQ.cur.f.id).s))+'</span></div>'}
function masterShow(){const c=MQ.cur;let h='<div class="qcard">'+masterBar()+'<div class="qq">'+c.q.q+'</div>';
  if(c.step===0)h+='<p><b>'+L('Pasul 1: ce formulă folosești?','Step 1: which formula do you use?')+'</b></p><div class="qmc">'+c.opts.map((o,k)=>'<label><input type="radio" name="qmc" value="'+k+'"> \\('+o.tex+'\\)</label>').join('')+'</div><p class="row"><button class="chk" id="mok">'+L('Verifică formula','Check the formula')+'</button> <button class="btn2" id="mquit">'+L('Ieși','Quit')+'</button></p><div id="qfb"></div>';
  else h+='<div class="qsol '+(c.fok?'ok':'no')+'">'+(c.fok?L('Formula e bună: ','Right formula: '):L('Nu. Formula corectă: ','No. The right formula: '))+'\\('+c.f.tex+'\\)</div><p><b>'+L('Pasul 2: aplic-o.','Step 2: apply it.')+'</b></p><div class="ans"><label>'+L('Răspuns','Answer')+'<input id="qin" autocomplete="off" inputmode="decimal"></label></div><p class="row"><button class="chk" id="mok">'+L('Verifică','Check')+'</button> <button class="btn2" id="mskip">'+L('Nu știu','Don’t know')+'</button> <button class="btn2" id="mquit">'+L('Ieși','Quit')+'</button></p><div id="qfb"></div>';
  h+='</div>';QB.innerHTML=h;qm(QB);$('mquit').onclick=()=>{MQ=null;home();qm(QB)};
  if(c.step===0)$('mok').onclick=()=>{const r=QB.querySelector('input[name=qmc]:checked');if(!r){$('qfb').innerHTML='<p class="hint">'+L('Alege o formulă.','Pick a formula.')+'</p>';return}c.fok=c.opts[+r.value]===c.f;c.step=1;masterShow();const i=$('qin');if(i)i.focus()};
  else{const i=$('qin');i.focus();i.addEventListener('keydown',e=>{if(e.key==='Enter')$('mok').click()});
    const fin=(skip)=>{if(c.done){masterNext();return}let ok=false,given='';if(!skip){given=i.value.trim();if(!given){$('qfb').innerHTML='<p class="hint">'+L('Scrie un răspuns.','Type an answer.')+'</p>';return}const v=evalx(given);if(!isFinite(v)){$('qfb').innerHTML='<p class="hint">'+L('Nu pot citi răspunsul.','I can’t read that answer.')+'</p>';return}ok=Math.abs(v-c.q.a)<=Math.max(c.q.tol,Math.abs(c.q.a)*0.002)}
      const m=mst(c.f.id),both=ok&&c.fok;m.n++;if(both){m.ok++;m.s++}else m.s=0;save();c.done=true;
      $('qfb').innerHTML='<div class="qsol '+(both?'ok':'no')+'"><b>'+(both?L('Perfect! ','Perfect! ')+(m.s>=NEED?L('Formulă stăpânită ★','Formula mastered ★'):'●'.repeat(m.s)):(ok?L('Calculul e bun, dar formula aleasă era greșită: o mai primești.','The calculation is right, but you picked the wrong formula: it comes back.'):L('Greșit. Răspuns: ','Wrong. Answer: ')+fm(c.q.a)+L(' · o mai primești.',' · it comes back.')))+'</b><br>'+c.q.sol+'</div>';
      qm($('qfb'));$('mok').textContent=L('Următoarea →','Next →');if($('mskip'))$('mskip').hidden=true;$('mok').focus()};
    $('mok').onclick=()=>fin(false);$('mskip').onclick=()=>fin(true)}}
function masterDone(){QB.innerHTML='<div class="qcard"><h3 style="margin-top:0;border:0">★ '+L('Toate formulele alese sunt stăpânite!','Every chosen formula is mastered!')+'</h3><p>'+L('Fiecare a ieșit corect de 3 ori la rând: ai recunoscut formula și ai aplicat-o.','Each one came out right 3 times in a row: you recognised the formula and applied it.')+'</p>'+masterTable(MQ.fs)+'<p class="row"><button class="chk" id="mreset">'+L('Resetează și ia-o de la capăt','Reset and go again')+'</button> <button class="btn2" id="qhome">'+L('Înapoi','Back')+'</button></p></div>';qm(QB);
  $('mreset').onclick=()=>{MQ.fs.forEach(f=>{mst(f.id).s=0});save();masterNext()};$('qhome').onclick=()=>{MQ=null;home();qm(QB)}}
function masterTable(fs){return'<table class="qtab"><tr><th>'+L('Formula','Formula')+'</th><th>'+L('Serie','Streak')+'</th><th>'+L('Corecte','Correct')+'</th></tr>'+fs.map(f=>{const m=mst(f.id);return'<tr><td>\\('+f.tex+'\\)</td><td>'+(m.s>=NEED?'★':'●'.repeat(m.s)+'○'.repeat(NEED-m.s))+'</td><td>'+m.ok+'/'+m.n+'</td></tr>'}).join('')+'</table>'}

window.__quiz={cur:()=>Q,m:()=>MQ};home();addEventListener('load',()=>qm(QB));
}}

/* ================= EXAM SIMULATOR: official demo exams + Lab08 mock, with "copy for Claude" ================= */
{const EB=$('exambox');if(EB){
const em=e=>{try{renderMathInElement(e,{delimiters:[{left:'\\[',right:'\\]',display:true},{left:'\\(',right:'\\)',display:false}],throwOnError:false})}catch(_){}};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const nz=s=>String(s||'').toLowerCase().replace(/\s+/g,'').replace(/[·*×]/g,'').replace(/→|⃗|vec|\\/g,'');
const num=(s)=>{const v=evalx(String(s||'').replace(/,(?=\d)/g,'.'));return isFinite(v)?v:NaN};
const near5=(s,a)=>{const v=num(s);return isFinite(v)&&Math.abs(v-a)<=6e-6+Math.abs(a)*1e-9};
const GA=[0,0.8,1.6,2.4,3.2,4.0,4.8,5.6,7.0,8.4,10];
/* ---------- small redrawn figures ---------- */
const FIG={
st:`<svg viewBox="0 0 420 220" class="efig"><g fill="none" stroke="currentColor"><line x1="40" y1="150" x2="410" y2="150"/><line x1="60" y1="10" x2="60" y2="205"/><polyline points="60,190 108,190 124,50 172,50" stroke-width="2"/><polyline points="172,50 332,130" stroke-width="2" stroke-dasharray="6 5"/></g><g fill="currentColor" font-size="13"><circle cx="108" cy="190" r="3"/><circle cx="124" cy="50" r="3"/><circle cx="172" cy="50" r="3"/><circle cx="332" cy="130" r="3"/><text x="4" y="54">S_B = 5</text><text x="4" y="134">S_C = 1</text><text x="4" y="194">S_A = −2</text><text x="104" y="166">3</text><text x="122" y="166">4</text><text x="168" y="166">7</text><text x="324" y="166">17</text><text x="400" y="144">t</text><text x="64" y="18">s</text></g></svg>`,
solar:`<pre class="etree">world space
   │ E1        C1 ← S(3,3)
planet local space
   │ E2        C2 ← S(1,1)
moon local space
               C3 ← S(0.5,0.5)
(C0 = unit circle blueprint)</pre>`,
bone:`<pre class="etree">world space
   │ E1
bone1 local space ── B1 ← S(4,2)
   │ E2
bone2 local space ── B2 ← S(3,2)
   │ E3
bone3 local space ── B3 ← S(2,1)
(B0 = diamond blueprint, width 2, height 1)</pre>`,
proj:`<svg viewBox="0 0 420 200" class="efig"><g fill="none" stroke="currentColor"><line x1="20" y1="170" x2="410" y2="170"/><line x1="40" y1="10" x2="40" y2="190"/><path d="M40 170 Q 190 -40 340 170" stroke-width="2"/><line x1="40" y1="170" x2="90" y2="120" stroke-width="2"/></g><g fill="currentColor" font-size="13"><text x="92" y="118">v₀</text><text x="58" y="162">θ</text><text x="186" y="58">T</text><text x="400" y="164">x</text><text x="46" y="18">y</text><text x="330" y="188">x_R</text></g></svg>`,
boat:`<svg viewBox="0 0 440 130" class="efig"><g fill="none" stroke="currentColor"><path d="M10 100 Q 120 95 220 100 T 430 100"/><path d="M60 98 L330 98 L350 84 L60 84 Z"/><rect x="180" y="60" width="40" height="24"/><line x1="200" y1="66" x2="370" y2="100" stroke-dasharray="5 4"/></g><g fill="currentColor" font-size="12"><circle cx="200" cy="66" r="3"/><text x="150" y="56">captain's eye (midpoint, 6.54 m)</text><text x="340" y="122">blind area</text><text x="60" y="122">30 m boat</text></g></svg>`,
tank:`<svg viewBox="-5 -6.5 18 13" class="efig" style="max-width:460px"><g stroke="currentColor" stroke-width=".04" fill="none" opacity=".35">${Array.from({length:18},(_,i)=>`<line x1="${i-5}" y1="-6.5" x2="${i-5}" y2="6.5"/>`).join('')}${Array.from({length:13},(_,i)=>`<line x1="-5" y1="${i-6.5}" x2="13" y2="${i-6.5}"/>`).join('')}</g><g stroke="currentColor" fill="none" stroke-width=".07"><line x1="-5" y1="0" x2="13" y2="0"/><line x1="0" y1="-6.5" x2="0" y2="6.5"/><path d="M9 0 A9 9 0 0 0 4.5 -7.79" stroke-dasharray=".3 .2"/><rect x="-1" y="-2" width="2" height="4" fill="rgba(128,128,128,.25)"/><rect x="8" y="-2" width="2" height="4" fill="rgba(128,128,128,.25)"/><rect x="8" y="-1" width="2" height="2" fill="currentColor"/><rect x="8.75" y="1" width="0.5" height="3" fill="currentColor"/></g><g fill="currentColor" font-size=".6"><text x="-1.6" y="-2.1">L</text><text x="1" y="-2.1">A</text><text x="1" y="2.6">G</text><text x="-1.6" y="2.6">D</text><text x="-.9" y=".7">B₀</text><text x="7.4" y="-2.1">L'</text><text x="10.1" y="-1">A''</text><text x="9.4" y="4.3">barrel</text><text x="10.2" y=".4">turret</text><text x="11" y="5">time = 0</text></g></svg>`
};
/* ---------- the exams ---------- */
const EXAMS=[
{id:'theo',title:L('Examen TEORIE · demo oficial (Series 2ZT)','THEORY exam · official demo (Series 2ZT)'),mins:60,kind:'theory',
 intro:L('Fără calculator, fără notițe, 1 oră. 10 întrebări-țintă (răspuns scurt) + 10 grilă. Notare oficială: răspunsurile corecte se transformă în notă după tabelul din examen (1→0.8 … 7→5.6, 8→7, 9→8.4, 10→10), separat pe cele două părți.','No calculator, no notes, 1 hour. 10 target questions (short answer) + 10 multiple choice. Official grading: correct answers turn into a grade through the exam’s table (1→0.8 … 7→5.6, 8→7, 9→8.4, 10→10), per part.'),
 items:[
 {h:L('Întrebări-țintă (răspuns scurt)','Target questions (short answer)')},
 {t:'short',n:1,q:'The sum of two obtuse angles exceeds the elementary period (Yes/No)?',ans:'N (No)',ck:s=>/^(n|no|nu)$/i.test(nz(s))},
 {t:'short',n:2,q:'Determine \\(\\arcsin\\!\\left(-\\frac{\\sqrt2}{2}\\right)\\) in radian.',ans:'−π/4',ck:s=>Math.abs(num(s)+Math.PI/4)<1e-4},
 {t:'short',n:3,q:'Complete this so-called ‘Point-to-Vector’ formula \\(\\overrightarrow{KM}=\\ldots\\)?',ans:'m − k  (position vectors: M − K)',ck:s=>/^(o?m)-(o?k)$/.test(nz(s).replace(/[()]/g,''))},
 {t:'short',n:4,q:'Determine the constant velocity (in m/s) between second 3 and second 4 from the graph (both axes in SI units).'+FIG.st,ans:'+7',ck:s=>Math.abs(num(String(s).replace(/m\/s/,''))-7)<1e-6},
 {t:'short',n:5,q:'Which object type does the dot product of two vector objects return (SCALAR or VECTOR)?',ans:'SCALAR',ck:s=>/scalar|scalair/.test(nz(s))},
 {t:'short',n:6,q:'When a cross product \\(\\vec a\\times\\vec b\\) equals the zero vector, which angle (in degrees) do \\(\\vec a\\) and \\(\\vec b\\) mutually subtend?',ans:'0°, 180°',ck:s=>{const z=nz(s);return/(^|[^0-9])0/.test(z)&&/180/.test(z)}},
 {t:'short',n:7,q:'When a matrix and its transpose matrix are of the same size, they must be square sized (Yes/No)?',ans:'Y (Yes)',ck:s=>/^(y|yes|da)$/i.test(nz(s))},
 {t:'short',n:8,q:'Given the TRS-composite action matrix \\(A=\\begin{pmatrix}a&b&c\\\\k&l&m\\\\0&0&1\\end{pmatrix}\\), answer the expression which determines the vertical scale factor \\(s_y\\).',ans:'s_y = √(b² + l²)',ck:s=>{const z=nz(s).replace(/s_?y=/,'').replace(/√/g,'sqrt').replace(/²/g,'^2');return/^sqrt\((b\^2\+l\^2|l\^2\+b\^2)\)$/.test(z)}},
 {t:'short',n:9,q:'Given the object tree of this solar system, answer the scale-free product matrix (for instance as T2·R1·R2, without any S) of the local embedding in the planet local space of the moon local space.'+FIG.solar,ans:'E2 = R2 · T2',ck:s=>nz(s).replace(/^e2=/,'')==='r2t2'},
 {t:'short',n:10,q:'Given the camera transformation \\(F_{\\vec c}(\\theta)=\\begin{pmatrix}s_x\\cos\\theta&-s_y\\sin\\theta&c_1\\\\s_x\\sin\\theta&s_y\\cos\\theta&c_2\\\\0&0&1\\end{pmatrix}\\) without scaling (\\(s_x=s_y=1\\)), return from its view transformation \\(V_{\\vec c}(\\theta)\\) only the third column.',ans:'(−v̂₁·c, −v̂₂·c, 1), where v̂₁, v̂₂ are the camera’s axis unit vectors and c is the camera position',ck:null},
 {h:L('Grilă (multiple choice)','Multiple choice')},
 {t:'mc',n:11,q:'Which single statement is false for angles \\(\\alpha\\neq k(90^\\circ)\\), \\(k\\in\\mathbb Z\\)?',o:['\\(\\cot(-\\alpha)\\tan\\alpha=1\\)','\\((\\sin(-\\alpha))^2+(\\cos\\alpha)^2=1\\)','\\(\\cot(-\\alpha)=\\frac{1}{\\tan(-\\alpha)}\\)','\\(\\cos(-\\alpha)=\\cos\\alpha\\)'],a:0},
 {t:'mc',n:12,q:'Select the one true domain in \\(\\mathbb R\\) of the function \\(\\arctan(x)\\).',o:['\\([-1,1]\\)','\\(]-1,1[\\)','\\([-\\frac\\pi2,\\frac\\pi2]\\)','\\(]-\\frac\\pi2,\\frac\\pi2[\\)','none of these'],a:4},
 {t:'mc',n:13,q:'Which one is true? Base vectors are ‘linearly independent’ means:',o:['they have a linear combination which equals the zero vector','their lengths are mutually different','none of them can be a linear combination of the remaining ones','they provide a linear combination to create any requested vector in their space','none of these'],a:2},
 {t:'mc',n:14,q:'Given this vector scheme of the projectile motion (launch from the origin at speed v₀ and angle θ), select its single correct location vector:'+FIG.proj,o:['\\(\\vec s=\\begin{pmatrix}(v_0\\cos\\theta)t\\\\0\\\\(v_0\\sin\\theta)t+\\frac12(-9.81)t^2\\end{pmatrix}\\)','\\(\\vec s=\\begin{pmatrix}v_0\\cos(\\theta t)\\\\v_0\\sin(\\theta t)+\\frac12(-9.81)t^2\\\\0\\end{pmatrix}\\)','\\(\\vec s=\\begin{pmatrix}(v_0\\cos\\theta)t\\\\(v_0\\sin\\theta)t+\\frac12(-9.81)t^2\\\\0\\end{pmatrix}\\)','\\(\\vec s=\\begin{pmatrix}(v_0\\cos\\theta)t\\\\(v_0\\sin\\theta)t-\\frac12(-9.81)t^2\\\\0\\end{pmatrix}\\)'],a:2},
 {t:'mc',n:15,q:'When a dot product gets negative, we conclude its corresponding subtended angle gets',o:['zero','acute','right','obtuse','none of these'],a:3},
 {t:'mc',n:16,q:'The cross product of a vector with itself returns',o:['the zero vector','the vector itself','zero','none of these'],a:0},
 {t:'mc',n:17,q:'Determine the only false statement about inverses, given \\(\\lambda\\in\\mathbb R\\setminus\\{0\\}\\), the identity \\(I\\) and invertible \\(A\\), \\(B\\):',o:['\\((A^{-1})^{-1}=A\\)','\\((\\lambda A)^{-1}=\\lambda^{-1}A\\)','\\((A\\cdot B)^{-1}=B^{-1}\\cdot A^{-1}\\)','\\(A\\cdot A^{-1}=I\\)'],a:1,lab:['1)','2)','3)','4)']},
 {t:'mc',n:18,q:'Select the one action matrix which pivots an object at distance 5 (from the origin) and scales it horizontally by factor \\(s_x=5\\).',o:['\\(\\begin{pmatrix}\\cos\\theta&-\\sin\\theta&5\\\\\\sin\\theta&\\cos\\theta&0\\\\0&0&1\\end{pmatrix}\\)','\\(\\begin{pmatrix}\\cos\\theta&-\\sin\\theta&5\\\\\\sin\\theta&\\cos\\theta&5\\\\0&0&1\\end{pmatrix}\\)','\\(\\begin{pmatrix}5\\cos\\theta&-\\sin\\theta&5\\\\5\\sin\\theta&\\cos\\theta&0\\\\0&0&1\\end{pmatrix}\\)','none of these'],a:2},
 {t:'mc',n:19,q:'Given the object tree of this moveable bone structure, answer the single correct product matrix to embed its bone B₃ in the bone₂ local space.'+FIG.bone,o:['\\(R_3\\cdot T_3\\)','\\(T_3\\cdot R_3\\)','\\(T_3\\cdot R_3\\cdot T_2\\cdot R_2\\)','\\(R_3\\cdot T_3\\cdot S_{(2,1)}\\)','\\(T_3\\cdot R_3\\cdot S_{(2,1)}\\)'],a:4},
 {t:'mc',n:20,q:'Which single one of these belongs to the 2D rasterizer stage (of the rendering pipeline)?',o:['view transformation','lighting','depth testing','vertex shader'],a:2}
]},
{id:'lab',title:L('Examen LAB (GeoGebra) · demo oficial (Series 2ZT)','LAB exam (GeoGebra) · official demo (Series 2ZT)'),mins:120,kind:'lab',
 intro:L('Până la 2 ore, cu GeoGebra Classic 6. Toate numerele cu 5 zecimale, rotunjite. Răspunsurile din căsuțe nu iau puncte fără pașii de calcul: scrie-i în căsuțele de strategie, apoi copiază totul pentru Claude.','Up to 2 hours, with GeoGebra Classic 6. All numbers with 5 decimals, rounded. Boxed answers score nothing without the calculation steps: write them in the strategy boxes, then copy everything for Claude.'),
 items:[
 {h:'TRIGONOMETRY · /6'},
 {t:'text',q:'This tow boat is 30 m long and suffers a <b>blind area</b> in front of it, half of the boat’s length, measured over a still flat sea up to its nose (the prow). The captain’s steering house and his viewpoint are exactly in the midpoint of the boat’s length.<br>Tow boats can also be designed so that their blind area in front of the prow is minimal: underneath the new design for the same boat body (30 m), the blind area equals only 1/8 of the boat’s length, and the captain’s viewpoint too lies at 1/8 of the boat’s length from the prow.<br>The captain’s line of sight down to the front waters subtends the so-called <b>angle of depression</b> with the flat still sea. The captain’s eye remained in both of the above designs at an altitude of 6.54 m above the flat still sea.'+FIG.boat},
 {t:'final',id:'boat',pts:1,q:'<b>Blind area: conclusive result.</b> Instead of horizontally shifting the steering house, the designer alternatively keeps it in its midpoint and increases the altitude of the captain’s eye, so the height of the steering house, to decrease the blind area. Answer the <i>difference</i> in altitude (m) required to go from the initial angle of depression (midpoint design) to the new angle of depression (1/8 design), but from such a midpoint-anchored altitude.',lab:'altitude difference =',a:9.81},
 {t:'steps',id:'boatS',pts:5,q:'<b>Blind area: solution strategy.</b> Your intermediate reasoning and calculation steps towards your answer.'},
 {h:'CROSS · /7'},
 {t:'text',q:'This oblique pyramid has a triangular base ABC and an apex D with base vertices A(−2, 2, 1), B(−1.18051, −3.36123, 0), C(2.74849, −1.40761, 0) and apex D(0, 0, 6).'},
 {t:'final',id:'area',pts:1,q:'<b>Oblique pyramid: area.</b> The area (no units) of the triangular base ABC, <i>obligatory</i> by making use of the cross product. Alternative workarounds not based on the cross product will not score.',lab:'area =',a:11.54304},
 {t:'steps',id:'areaS',pts:2,q:'<b>Strategy to area.</b> Your intermediate reasoning and calculation steps, <i>obligatory</i> based on the cross product.'},
 {t:'final',id:'height',pts:1,q:'<b>Oblique pyramid: height.</b> The height of this oblique pyramid, <i>obligatory</i> making use of the cross and the dot product.',lab:'height =',a:5.41848},
 {t:'steps',id:'heightS',pts:3,q:'<b>Strategy to height</b> (include obligatory a sketch, describe it in words). Your steps, <i>obligatory</i> based on the cross and dot product.'},
 {h:'SCENE GRAPHS · /7'},
 {t:'text',q:'<b>Tank wars.</b> A tank patrolling a circular trajectory around its headquarters <i>keeps pointing</i> its turret with barrel towards the South. Namings are obligatory: the rectangular blueprint <b>B₀</b> with vertices L(−1, 2), A(1, 2), G(1, −2), D(−1, −2) scales uniformly by factor 1 to the driving <b>tank</b>; it scales non-uniformly by factor 0.5 to the hence square <b>turret</b>; and non-uniformly by factor 0.25 to the hence stretched <b>barrel</b>. The tank’s centroid rides in a circle around the headquarters in the origin. One round takes 30 minutes, anti-clockwise; the initial position of the tank’s centroid is (9, 0) at time 0. The pivot centroid of the turret is located in the tank’s centroid. The barrel is fixed immovably midway to the turret, as portrayed.'+FIG.tank},
 {t:'steps',id:'tree',pts:1,q:'<b>Tank wars: object tree.</b> Tie up the tank-turret-barrel system as a layered scene graph (world space → …). Do not yet describe the matrices, just the tree.'},
 {t:'final',id:'lx',pts:1,q:'<b>Left front.</b> The x-coordinate of the tank’s left front vertex L′ at time = 16 minutes.',lab:'x_L′ =',a:-7.40936},
 {t:'steps',id:'lxS',pts:2,q:'<b>Strategy to left front.</b> Your intermediate embedding transformations Eᵢ used to compute x_L′.'},
 {t:'final',id:'ax',pts:1,q:'<b>Turret.</b> The x-coordinate of the turret’s vertex A″ at time = 17 minutes.',lab:'x_A″ =',a:-7.22191},
 {t:'steps',id:'axS',pts:2,q:'<b>Strategy to turret.</b> Your intermediate embedding transformations Eᵢ used to compute x_A″.'}
]},
{id:'lab08',title:L('Mock Lab08 (Q1Q2 pe hârtie + Q3 GeoGebra)','Mock Lab08 (Q1Q2 on paper + Q3 GeoGebra)'),mins:120,kind:'lab',
 intro:L('Q1 și Q2 fără calculator (80 min), Q3 cu GeoGebra (40 min), 5 zecimale. Scrie pașii exact cum i-ai scrie pe foaie.','Q1 and Q2 without a calculator (80 min), Q3 with GeoGebra (40 min), 5 decimals. Write your steps exactly as you would on paper.'),
 items:[
 {h:'Q1 · Baltimore’s meteo · /6'},
 {t:'text',q:'Average monthly temperatures (°F) for Baltimore behave sinusoidally. The months run horizontally from x = 1 (January, 32 °F, the minimum) up to 13; the maximum is 77 °F in July (x = 7); the period is 12 months.'},
 {t:'steps',id:'baltS',pts:4,q:'Retrieve the general sine function \\(h(x)=r\\sin(\\omega x+\\theta)+c\\) for any moment x of the measured year. Reasoning:'},
 {t:'final',id:'balt',pts:1,q:'Answer: \\(h(x)\\) (write it out; the check uses h(12))',lab:'h(12) from your model =',a:35.01443,tol:0.01},
 {t:'steps',id:'baltD',pts:1,q:'According to your model, what would Baltimore’s temperature for December (x = 12) look like? Reasoning & answer:'},
 {h:'Q2 · Gun unit vector · /7'},
 {t:'text',q:'The position of a moving target S with time t is \\(\\vec s(t)=\\vec a+t\\,\\overrightarrow{AB}\\), with A(−3, 12), B(13, 15) and \\(t=\\frac13\\).'},
 {t:'steps',id:'gunS',pts:6,q:'Compute stepwise the gun unit vector \\(\\hat s=\\frac{\\overrightarrow{OS}}{\\|\\overrightarrow{OS}\\|}\\) which directs from the origin O to the moving target S.'},
 {t:'final',id:'gunx',pts:0.5,q:'\\(\\hat s_x\\)',lab:'ŝₓ =',a:0.17666,tol:0.00001},
 {t:'final',id:'guny',pts:0.5,q:'\\(\\hat s_y\\)',lab:'ŝ_y =',a:0.98427,tol:0.00001},
 {h:'Q3 (GeoGebra) · City fireworks · /7'},
 {t:'text',q:'A fuse is shot from ground level with an initial speed of 70 m/s at 75° with the horizontal, and explodes exactly at its highest point. Neglect air resistance, use g = 9.80665 m/s², and put the launch point in the origin.'},
 {t:'steps',id:'fireS',pts:1,q:'Sketch (describe in words) the decomposition of the initial velocity vector and the trajectory.'},
 {t:'final',id:'ft',pts:2,q:'Time (s) from launch to explosion.',lab:'t =',a:6.89479},
 {t:'final',id:'fy',pts:3,q:'Height (m) at which the fuse explodes.',lab:'y_max =',a:233.095},
 {t:'final',id:'fx',pts:1,q:'Horizontal displacement (m) from launch to explosion.',lab:'Δx =',a:124.91524},
 {t:'steps',id:'fireT',pts:0,q:'Calculation steps for t, y_max and Δx:'}
]}
];
/* ---------- state ---------- */
S.exam=S.exam||{};
const ES=id=>S.exam[id]||(S.exam[id]={v:{},t0:0,done:false,self:{}});
let cur=null,tk=null;
function list(){clearInterval(tk);cur=null;
  EB.innerHTML='<div class="row" style="align-items:stretch">'+EXAMS.map(x=>{const s=S.exam[x.id];const st=s&&s.done?L('trimis · vezi rezultatul','submitted · see result'):s&&s.t0?L('în lucru','in progress'):L('neînceput','not started');return'<div class="card" style="flex:1 1 260px"><h4>'+x.title+'</h4><p>'+x.intro+'</p><p><b>⏱ '+x.mins+' min</b> · '+st+'</p><p class="row"><button class="chk" data-ex="'+x.id+'">'+(s&&s.t0&&!s.done?L('Continuă','Continue'):s&&s.done?L('Deschide','Open'):L('Începe','Start'))+'</button>'+(s&&s.t0?' <button class="btn2" data-rs="'+x.id+'">'+L('Reia de la zero','Start over')+'</button>':'')+'</p></div>'}).join('')+'</div>';
  EB.querySelectorAll('[data-ex]').forEach(b=>b.onclick=()=>open(b.dataset.ex));EB.querySelectorAll('[data-rs]').forEach(b=>b.onclick=()=>{delete S.exam[b.dataset.rs];save();list()})}
function left(x,s){return Math.max(0,x.mins*60-Math.floor((Date.now()-s.t0)/1000))}
function fmtT(r){return Math.floor(r/60)+':'+String(r%60).padStart(2,'0')}
function open(id){const x=EXAMS.find(e=>e.id===id),s=ES(id);if(!s.t0){s.t0=Date.now();save()}cur=x;
  let h='<div class="examhead"><b>'+x.title+'</b><span id="etimer"></span><button class="btn2" id="eback">← '+L('toate examenele','all exams')+'</button></div>';
  x.items.forEach((it,i)=>{const k=it.id||('n'+it.n),v=s.v[k]||'',dis=s.done?' disabled':'';
    if(it.h){h+='<h3>'+it.h+'</h3>';return}
    if(it.t==='text'){h+='<div class="eq etext">'+it.q+'</div>';return}
    if(it.t==='short')h+='<div class="eq"><div><b>'+it.n+'.</b> '+it.q+'</div><input class="einp" data-k="'+k+'" value="'+esc(v)+'"'+dis+' autocomplete="off"></div>';
    if(it.t==='mc'){const lab=it.lab||'ABCDE'.split('').map(c=>c+')');h+='<div class="eq"><div><b>'+it.n+'.</b> '+it.q+'</div><div class="qmc">'+it.o.map((o,j)=>'<label><input type="radio" name="'+k+'" value="'+j+'"'+(String(v)===String(j)?' checked':'')+dis+'> '+lab[j]+' '+o+'</label>').join('')+'</div></div>'}
    if(it.t==='final')h+='<div class="eq"><div>'+it.q+' <span class="epts">/'+it.pts+'</span></div><div class="ans"><label>'+it.lab+'<input class="einp" data-k="'+k+'" value="'+esc(v)+'"'+dis+' autocomplete="off" inputmode="decimal"></label></div></div>';
    if(it.t==='steps')h+='<div class="eq"><div>'+it.q+(it.pts?' <span class="epts">/'+it.pts+'</span>':'')+'</div><textarea class="einp etxt" data-k="'+k+'"'+dis+' placeholder="'+L('Pașii tăi, ca pe foaie…','Your steps, as on paper…')+'">'+esc(v)+'</textarea></div>'});
  h+='<div id="eres"></div><p class="row">'+(s.done?'':'<button class="chk" id="esub">'+L('Predă examenul','Hand in')+'</button> ')+'<button class="btn2" id="ecopy">📋 '+L('Copiază pentru Claude','Copy for Claude')+'</button> <span id="ecmsg" class="hint"></span></p><textarea id="eout" class="etxt" readonly hidden></textarea>';
  EB.innerHTML=h;em(EB);
  EB.querySelectorAll('.einp').forEach(e=>e.addEventListener('input',()=>{s.v[e.dataset.k]=e.value;save()}));
  EB.querySelectorAll('input[type=radio]').forEach(e=>e.addEventListener('change',()=>{s.v[e.name]=e.value;save()}));
  $('eback').onclick=list;$('ecopy').onclick=()=>copyOut(x,s);if($('esub'))$('esub').onclick=()=>{if(!confirmBox())return;s.done=true;s.t1=Date.now();save();open(id)};
  if(s.done)result(x,s);else{const tick=()=>{const r=left(x,s),e=$('etimer');if(e){e.textContent='⏱ '+fmtT(r);e.className=r<300?'elow':''}if(r<=0){clearInterval(tk);s.done=true;s.t1=Date.now();save();open(id)}};tick();tk=setInterval(tick,1000)}
  window.scrollTo(0,EB.offsetTop-10)}
function confirmBox(){const b=$('esub');if(b.dataset.ok)return true;b.dataset.ok=1;b.textContent=L('Sigur? Apasă din nou ca să predai','Sure? Press again to hand in');return false}
function grade(x,s){const r={short:0,mc:0,ns:0,nm:0,pts:0,max:0,steps:0,rows:[]};
  x.items.forEach(it=>{const k=it.id||('n'+it.n),v=s.v[k];
    if(it.t==='short'){r.ns++;let ok=it.ck?!!(v&&it.ck(v)):!!s.self[k];if(it.ck===null)r.selfQ=true;if(ok)r.short++;r.rows.push({it,k,v,ok})}
    if(it.t==='mc'){r.nm++;const ok=v!==undefined&&+v===it.a;if(ok)r.mc++;r.rows.push({it,k,v,ok})}
    if(it.t==='final'){r.max+=it.pts;const ok=it.tol?Math.abs(num(v)-it.a)<=it.tol:near5(v,it.a);if(ok)r.pts+=it.pts;r.rows.push({it,k,v,ok})}
    if(it.t==='steps'){r.steps+=it.pts;r.rows.push({it,k,v,ok:null})}});
  return r}
function result(x,s){const r=grade(x,s);let h='<div class="qcard">';
  if(x.kind==='theory'){const g1=GA[r.short],g2=GA[r.mc];h+='<h3 style="margin-top:0;border:0">'+fm2(g1+g2)+' / 20</h3><p>'+L('Țintă','Target')+': '+r.short+'/10 → '+g1+' · '+L('Grilă','Multiple choice')+': '+r.mc+'/10 → '+g2+'</p>'}
  else h+='<h3 style="margin-top:0;border:0">'+L('Răspunsuri finale','Final answers')+': '+fm2(r.pts)+' / '+r.max+'</h3><p>'+L('Mai sunt ','Another ')+r.steps+L(' puncte pe pași: apasă „Copiază pentru Claude” și lipește în chat ca să ți-i corectez.',' points are for the steps: press “Copy for Claude” and paste it in the chat so I can grade them.')+'</p>';
  h+=r.rows.map(o=>{const it=o.it;let exp='',mine=o.v===undefined||o.v===''?'—':esc(o.v);
    if(it.t==='mc'){const lab=it.lab||'ABCDE'.split('').map(c=>c+')');exp=lab[it.a];mine=o.v===undefined?'—':lab[+o.v]}
    if(it.t==='short')exp=it.ans;if(it.t==='final')exp=fm5(it.a);if(it.t==='steps')return'';
    const self=it.t==='short'&&it.ck===null?' <label class="hint"><input type="checkbox" data-self="'+o.k+'"'+(s.self[o.k]?' checked':'')+'> '+L('am avut-o corect','I had it right')+'</label>':'';
    return'<div class="qrev '+(o.ok?'ok':'no')+'">'+(it.n?it.n+'. ':'')+(it.t==='final'?it.lab:'')+' '+L('tu','you')+': <b>'+mine+'</b> · '+L('oficial','official')+': '+exp+self+'</div>'}).join('');
  h+='</div>';$('eres').innerHTML=h;em($('eres'));$('eres').querySelectorAll('[data-self]').forEach(c=>c.onchange=()=>{s.self[c.dataset.self]=c.checked;save();result(x,s)})}
const fm2=v=>(+v.toFixed(2)).toString(),fm5=v=>(+v).toFixed(5);
function copyOut(x,s){const r=grade(x,s),used=s.t0?Math.round(((s.t1||Date.now())-s.t0)/60000):0,strip=q=>String(q).replace(/<svg[\s\S]*?<\/svg>|<pre[\s\S]*?<\/pre>/g,' [figure] ').replace(/<br>/g,'\n').replace(/<[^>]+>/g,'').replace(/\\\(|\\\)/g,'$').replace(/&amp;/g,'&');
  let t='=== dontfailinmaths · '+strip(x.title)+' · '+new Date().toLocaleString()+' · '+L('timp folosit','time used')+': '+used+' / '+x.mins+' min'+(s.done?'':' · ('+L('nepredat încă','not handed in yet')+')')+' ===\n';
  x.items.forEach(it=>{const k=it.id||('n'+it.n),v=(s.v[k]||'').trim();
    if(it.h){t+='\n## '+strip(it.h)+'\n';return}
    if(it.t==='text'){t+='\n[CONTEXT] '+strip(it.q)+'\n';return}
    if(it.t==='short'||it.t==='mc'){const row=r.rows.find(o=>o.k===k),lab=it.lab||'ABCDE'.split('').map(c=>c+')');t+='\n['+it.n+'] '+strip(it.q)+'\n'+L('Răspunsul meu','My answer')+': '+(it.t==='mc'?(v===''?'—':lab[+v]):v||'—')+'  →  '+(row.ok?'✓':'✗')+' ('+L('oficial','official')+': '+(it.t==='mc'?lab[it.a]:it.ans)+')\n';return}
    if(it.t==='final'){const row=r.rows.find(o=>o.k===k);t+='\n[FINAL /'+it.pts+'] '+strip(it.q)+'\n'+it.lab+' '+(v||'—')+'  →  '+(row.ok?'✓':'✗')+' ('+L('oficial','official')+': '+fm5(it.a)+')\n';return}
    if(it.t==='steps')t+='\n[STEPS'+(it.pts?' /'+it.pts:'')+'] '+strip(it.q)+'\n'+L('Pașii mei','My steps')+':\n'+(v||'(empty)')+'\n'});
  t+='\n---\n'+(x.kind==='theory'?L('Scor automat: ','Auto score: ')+fm2(GA[r.short]+GA[r.mc])+' / 20\n':L('Puncte pe răspunsuri finale: ','Points on final answers: ')+fm2(r.pts)+' / '+r.max+'\n')+L('Claude: corectează-mi pașii ca la examenul LINA, pe puncte, spune-mi unde pierd puncte și ce să repet.','Claude: please grade my steps like the LINA exam, point by point, tell me where I lose points and what to review.');
  const o=$('eout');o.hidden=false;o.value=t;o.select();const done=m=>$('ecmsg').textContent=m;try{navigator.clipboard.writeText(t).then(()=>done(L('Copiat ✓ Lipește-l în chat la Claude.','Copied ✓ Paste it into the chat with Claude.')),()=>done(L('Selectat: Ctrl+C','Selected: Ctrl+C')))}catch(e){done(L('Selectat: Ctrl+C','Selected: Ctrl+C'))}}
window.__exam={EXAMS,grade:(id)=>grade(EXAMS.find(e=>e.id===id),ES(id))};
list();
}}

/* ================= THEORY IN SHORT: read mode + flashcards (cards in English, like the exam) ================= */
{const TB=$('theobox');if(TB){
const tm=e=>{try{renderMathInElement(e,{delimiters:[{left:'\\[',right:'\\]',display:true},{left:'\\(',right:'\\)',display:false}],throwOnError:false})}catch(_){}};
/* [chapter, front, back]  ·  ★ = came up in the official demo exam */
const CARDS=[
['l0','What is the elementary period of sine and cosine?','\\(360^\\circ\\), i.e. \\(2\\pi\\) rad.'],
['l0','★ Can the sum of two obtuse angles exceed the elementary period?','No. Each obtuse angle is below 180°, so the sum stays below 360°.'],
['l0','Degrees ↔ radians?','deg → rad: \\(\\times\\frac{\\pi}{180}\\) · rad → deg: \\(\\times\\frac{180}{\\pi}\\) · 1 rad ≈ 57.29578°.'],
['l0','Discriminant of \\(ax^2+bx+c=0\\), and what its sign tells you?','\\(D=b^2-4ac\\). D &gt; 0: two real roots · D = 0: one · D &lt; 0: none. Roots \\(x=\\frac{-b\\pm\\sqrt D}{2a}\\).'],
['l1','SOH CAH TOA?','In a <b>right</b> triangle: \\(\\sin=\\frac{opp}{hyp}\\), \\(\\cos=\\frac{adj}{hyp}\\), \\(\\tan=\\frac{opp}{adj}\\).'],
['l1','When can you use Pythagoras?','Only in a right triangle: \\(c^2=a^2+b^2\\), c the hypotenuse.'],
['l1','Naming convention in a triangle?','Angle α sits at vertex A, β at B, γ at C. Side a is <b>opposite</b> A, b opposite B, c opposite C.'],
['l1','Law of sines? When?','\\(\\frac{a}{\\sin\\alpha}=\\frac{b}{\\sin\\beta}=\\frac{c}{\\sin\\gamma}\\). When you know a side and its opposite angle (ASA, AAS, SSA).'],
['l1','Law of cosines? When?','\\(a^2=b^2+c^2-2bc\\cos\\alpha\\). When you know two sides and the angle between them (SAS), or all three sides (SSS).'],
['l1','Why is SSA the ambiguous case?','arcsin gives one angle, but \\(180^\\circ-\\alpha\\) has the same sine. Check whether that second angle still fits in the triangle.'],
['l1','Area of a triangle from two sides and the angle between them?','\\(A=\\tfrac12ab\\sin\\gamma\\).'],
['l2','Coordinates of a point on the unit circle at angle θ?','\\((\\cos\\theta,\\sin\\theta)\\): cos is x, sin is y.'],
['l2','Signs per quadrant?','Q1: all + · Q2: only sin + · Q3: only tan + · Q4: only cos +.'],
['l2','Exact values at 30°, 45°, 60°?','sin: \\(\\frac12,\\frac{\\sqrt2}2,\\frac{\\sqrt3}2\\) · cos: \\(\\frac{\\sqrt3}2,\\frac{\\sqrt2}2,\\frac12\\) · tan: \\(\\frac{\\sqrt3}3,1,\\sqrt3\\).'],
['l2','Pythagorean identity?','\\(\\sin^2\\alpha+\\cos^2\\alpha=1\\), also with \\((\\sin(-\\alpha))^2\\) since squaring removes the sign.'],
['l2','Negative angles: cos(−α), sin(−α), tan(−α), cot(−α)?','cos is even: \\(\\cos(-\\alpha)=\\cos\\alpha\\). The others are odd: \\(\\sin(-\\alpha)=-\\sin\\alpha\\), \\(\\tan(-\\alpha)=-\\tan\\alpha\\), \\(\\cot(-\\alpha)=-\\cot\\alpha\\).'],
['l2','★ Is \\(\\cot(-\\alpha)\\tan\\alpha=1\\)?','No, it is <b>−1</b>: \\(\\cot(-\\alpha)=-\\cot\\alpha\\) and \\(\\cot\\alpha\\tan\\alpha=1\\). This was the false statement in demo Q11.'],
['l2','tan and cot in terms of sin and cos?','\\(\\tan=\\frac{\\sin}{\\cos}\\), \\(\\cot=\\frac{\\cos}{\\sin}=\\frac1{\\tan}\\). tan is undefined at 90° + k·180°, cot at k·180°.'],
['l2','sin and cos of \\(180^\\circ-\\alpha\\)?','\\(\\sin(180^\\circ-\\alpha)=\\sin\\alpha\\), \\(\\cos(180^\\circ-\\alpha)=-\\cos\\alpha\\).'],
['l3','arcsin: domain and range?','In: \\([-1,1]\\) · out: \\([-\\frac\\pi2,\\frac\\pi2]\\).'],
['l3','arccos: domain and range?','In: \\([-1,1]\\) · out: \\([0,\\pi]\\).'],
['l3','★ arctan: domain and range?','In: <b>all of ℝ</b> · out: \\(]-\\frac\\pi2,\\frac\\pi2[\\) (open). So the domain options in demo Q12 were all wrong: “none of these”.'],
['l3','★ \\(\\arcsin(-\\frac{\\sqrt2}2)\\)?','\\(-\\frac\\pi4\\). Not \\(\\frac{7\\pi}4\\): arcsin only answers in \\([-\\frac\\pi2,\\frac\\pi2]\\).'],
['l3','Why use atan2(y, x) instead of arctan(y/x)?','arctan cannot tell Q1 from Q3 (or Q2 from Q4). atan2 looks at both signs and gives the full angle in \\((-\\pi,\\pi]\\).'],
['l3','General sine function and its parameters?','\\(h(x)=r\\sin(\\omega x+\\theta)+c\\): amplitude \\(r=\\frac{max-min}2\\), midline \\(c=\\frac{max+min}2\\), \\(\\omega=\\frac{2\\pi}T\\), θ the phase shift.'],
['l3','Period from ω?','\\(T=\\frac{2\\pi}{\\omega}\\).'],
['l4','★ Point-to-vector formula \\(\\overrightarrow{KM}\\)?','\\(\\overrightarrow{KM}=\\vec m-\\vec k\\): head minus tail (end point minus start point).'],
['l4','Length and unit vector?','\\(\\|\\vec v\\|=\\sqrt{x^2+y^2(+z^2)}\\) · \\(\\hat v=\\frac{\\vec v}{\\|\\vec v\\|}\\), length 1, same direction.'],
['l4','Vector of length ℓ at angle α?','\\((\\ell\\cos\\alpha,\\;\\ell\\sin\\alpha)\\).'],
['l4','★ Linearly independent base vectors means…','None of them can be written as a linear combination of the others.'],
['l4','What does a set of base vectors that spans the space give you?','Every vector of the space is a linear combination of them.'],
['l4','Multiplying a vector by λ?','Length × |λ|. λ &lt; 0 flips the direction.'],
['l4','Lerp between A and B?','\\(P=A+t(B-A)\\): t = 0 gives A, t = 1 gives B, t = 0.5 the midpoint.'],
['l5','The three kinematics equations, and how to pick one?','\\(v=v_0+at\\) (no Δx) · \\(\\Delta x=v_0t+\\frac12at^2\\) (no v) · \\(v^2=v_0^2+2a\\Delta x\\) (no t). Pick the one without the quantity you don’t know and don’t need.'],
['l5','★ Velocity from an s–t graph?','The slope: \\(v=\\frac{\\Delta s}{\\Delta t}\\). From (3, −2) to (4, 5): \\(\\frac{5-(-2)}{1}=+7\\) m/s.'],
['l5','★ Location vector of a projectile from the origin?','\\(\\vec s=\\big((v_0\\cos\\theta)t,\\;(v_0\\sin\\theta)t+\\frac12(-9.81)t^2,\\;0\\big)\\). The −9.81 already carries the minus: a second minus in front would make it fly up forever.'],
['l5','Projectile: what stays constant?','The horizontal velocity \\(v_0\\cos\\theta\\). Gravity only changes the vertical part.'],
['l5','Time to the top and maximum height?','\\(t_{top}=\\frac{v_0\\sin\\theta}g\\) · \\(y_{max}=\\frac{(v_0\\sin\\theta)^2}{2g}\\).'],
['l6','★ What does the dot product return?','A <b>scalar</b> (a number): \\(\\vec a\\cdot\\vec b=\\sum a_ib_i=\\|\\vec a\\|\\|\\vec b\\|\\cos\\theta\\).'],
['l6','★ Sign of the dot product and the angle?','&gt; 0: acute · = 0: right angle (perpendicular) · &lt; 0: <b>obtuse</b>.'],
['l6','Angle between two vectors?','\\(\\theta=\\arccos\\frac{\\vec a\\cdot\\vec b}{\\|\\vec a\\|\\|\\vec b\\|}\\).'],
['l6','\\(\\vec a\\cdot\\vec a\\)?','\\(\\|\\vec a\\|^2\\).'],
['l6','Length of the projection of a on b?','\\(\\vec a\\cdot\\hat b\\) (dot with the <b>unit</b> vector of b).'],
['l6','Dot product in lighting?','Brightness = \\(\\hat n\\cdot\\hat l\\) (normal · light direction), clamped at 0.'],
['l7','What does the cross product return, and where does it exist?','A <b>vector</b>, only in 3D, perpendicular to both \\(\\vec a\\) and \\(\\vec b\\) (right-hand rule).'],
['l7','Length of \\(\\vec a\\times\\vec b\\)?','\\(\\|\\vec a\\|\\|\\vec b\\|\\sin\\theta\\) = area of the parallelogram. The triangle is half of it.'],
['l7','★ \\(\\vec a\\times\\vec a\\)?','The <b>zero vector</b> (not the number zero).'],
['l7','★ \\(\\vec a\\times\\vec b=\\vec 0\\): which angle between them?','0° or 180°: the vectors are parallel or anti-parallel.'],
['l7','Is the cross product commutative?','No: \\(\\vec a\\times\\vec b=-\\vec b\\times\\vec a\\) (anti-commutative).'],
['l7','Height of a pyramid with base ABC and apex D?','\\(\\hat n=\\frac{\\vec{AB}\\times\\vec{AC}}{\\|\\ldots\\|}\\), then \\(h=|\\vec{AD}\\cdot\\hat n|\\): cross for the normal, dot to project.'],
['l8','Newton’s second law?','\\(\\sum\\vec F=m\\vec a\\).'],
['l8','Weight on an incline of angle θ?','Along the slope \\(mg\\sin\\theta\\), into the slope \\(mg\\cos\\theta\\) (balanced by the normal force N).'],
['l8','Newton’s third law?','Action = reaction: equal size, opposite direction, acting on the other body.'],
['l9','Size of a product?','\\((m\\times n)(n\\times p)=m\\times p\\). The inner sizes must match.'],
['l9','Is \\(AB=BA\\)?','In general no: matrix multiplication is not commutative.'],
['l9','Transpose and inverse of a product?','\\((AB)^T=B^TA^T\\) · \\((AB)^{-1}=B^{-1}A^{-1}\\): reverse the order.'],
['l9','★ \\((\\lambda A)^{-1}\\)?','\\(\\lambda^{-1}A^{-1}\\). Not \\(\\lambda^{-1}A\\): that was the false statement in demo Q17.'],
['l9','★ A matrix and its transpose have the same size. Square?','Yes: m × n and n × m equal means m = n.'],
['l9','Inverse of a 2 × 2 matrix?','\\(\\begin{bmatrix}a&b\\\\c&d\\end{bmatrix}^{-1}=\\frac1{ad-bc}\\begin{bmatrix}d&-b\\\\-c&a\\end{bmatrix}\\). det = 0: singular, no inverse.'],
['l10','Why 3 × 3 matrices for 2D?','Homogeneous coordinates (x, y, 1) let translation be a matrix product too.'],
['l10','TRS order?','\\(M=T\\,R\\,S\\): S acts first (rightmost), then R, then T.'],
['l10','★ Read a TRS matrix \\(\\begin{pmatrix}a&b&c\\\\k&l&m\\\\0&0&1\\end{pmatrix}\\)?','Translation (c, m) · \\(s_x=\\sqrt{a^2+k^2}\\) (column 1) · \\(s_y=\\sqrt{b^2+l^2}\\) (column 2) · \\(\\theta=\\operatorname{atan2}(k,a)\\).'],
['l10','★ What does a scale \\(s_x\\) do to the matrix?','It multiplies only the first column: \\(T(5,0)R(\\theta)S(5,1)=\\begin{pmatrix}5\\cos\\theta&-\\sin\\theta&5\\\\5\\sin\\theta&\\cos\\theta&0\\\\0&0&1\\end{pmatrix}\\) (demo Q18).'],
['l10','Rotate about a pivot P?','\\(T(P)\\,R(\\theta)\\,T(-P)\\).'],
['l10','Orbit transformation?','\\(R(\\theta)\\,T(d,0)\\): translate first, then rotate around the parent. It breaks the TRS order on purpose.'],
['l10','Column vs row formalism?','Transpose every matrix and reverse the order: \\(TRS\\,\\vec p\\) becomes \\(\\vec p^T S^TR^TT^T\\).'],
['l11','What is an embedding transformation E?','The matrix that takes a child’s local space into its parent’s space.'],
['l11','World position of a node deep in the tree?','\\(W=E_1E_2\\cdots E_n\\cdot p\\): root on the left, the node on the right.'],
['l11','Bone embedding?','\\(E=T(\\ell_{parent},0)\\,R(\\text{angle})\\): mount at the end of the parent bone, then rotate.'],
['l11','★ Planet/moon embedding (scale-free)?','Orbit: \\(E_2=R_2\\,T_2\\) (rotate around the planet after moving out).'],
['l11','Where does the blueprint scale S go?','It stays at its own node (the body of that object) and is not passed on to the children: embeddings are scale-free.'],
['l11','★ Embed bone B₃ (body S(2, 1)) in bone₂ space?','\\(T_3\\,R_3\\,S_{(2,1)}\\): the embedding E₃ = T₃R₃, times the body’s own scale.'],
['l11','World angle of a child?','The sum of all rotation angles along the chain.'],
['l12','The four stages of the rendering pipeline?','Application (CPU) → Geometry (3D, vertices) → Rasterizer (2D, pixels) → Display.'],
['l12','What happens in the geometry stage?','Model → world, view transformation, vertex shader and per-vertex lighting, projection, clipping, screen mapping.'],
['l12','★ What happens in the rasterizer stage?','Triangle setup and traversal, pixel shading, texturing, <b>depth testing</b> (z-buffer), blending.'],
['l12','Frustum?','The truncated pyramid between the near and far plane that a 3D camera sees. Everything outside is clipped.'],
['l12','Perspective projection onto a plane at distance d?','\\(x\'=\\frac{d\\,x}z\\), \\(y\'=\\frac{d\\,y}z\\): further away means smaller.'],
['l12','Camera transformation F?','\\(F=T(\\vec c)\\,R(\\theta)\\,S(s)\\): takes the fixed game window to the camera window in the world.'],
['l12','View transformation V?','\\(V=F^{-1}=S(\\tfrac1s)\\,R(-\\theta)\\,T(-\\vec c)\\): takes the world into the game window.'],
['l12','★ Third column of V without scaling?','\\((-\\hat v_1\\cdot\\vec c,\\;-\\hat v_2\\cdot\\vec c,\\;1)\\), with \\(\\hat v_1=(\\cos\\theta,\\sin\\theta)\\), \\(\\hat v_2=(-\\sin\\theta,\\cos\\theta)\\). Not \\((-c_1,-c_2)\\) unless θ = 0.'],
['l12','Zoom: s &lt; 1 or s &gt; 1?','s &lt; 1: smaller camera window → zoom in (×1/s bigger). s &gt; 1: zoom out.']
];
const CH={l0:'0 · Arithmetic',l1:'1 · Triangles',l2:'2 · Unit circle',l3:'3 · Functions',l4:'4 · Vectors',l5:'5 · Kinematics',l6:'6 · Dot product',l7:'7 · Cross product',l8:'8 · Dynamics',l9:'9 · Matrices',l10:'10 · TRS',l11:'11 · Scene graphs',l12:'12 · View'};
CARDS.forEach((c,i)=>c.id=c[0]+'-'+i);
S.th=S.th||{};
const touch=matchMedia('(pointer:coarse)').matches;let setOpen=!matchMedia('(max-width:700px)').matches;
let mode='cards',sel=new Set(Object.keys(CH)),onlyNew=false,deck=[],pos=0,flip=false,star=false;
function pool(){return CARDS.filter(c=>sel.has(c[0])&&(!onlyNew||S.th[c.id]!==1)&&(!star||c[1].startsWith('★')))}
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function known(){return CARDS.filter(c=>S.th[c.id]===1).length}
function top(){const ns=CARDS.filter(c=>sel.has(c[0])).length;return'<details class="thset" id="tset"'+(setOpen?' open':'')+'><summary>⚙ '+L('Setări','Settings')+' · '+sel.size+L(' capitole · ',' chapters · ')+(onlyNew?L('doar ce nu știu','only unknown'):star?'★':L('toate cartonașele','all cards'))+' · '+L('știi ','known ')+known()+'/'+CARDS.length+'</summary><div class="qtop"><b>'+L('Capitole','Chapters')+'</b> <button class="btn2" id="tall">'+L('toate','all')+'</button> <button class="btn2" id="tnone">'+L('niciunul','none')+'</button><div class="thchips">'+Object.keys(CH).map(k=>{const n=CARDS.filter(c=>c[0]===k),kn=n.filter(c=>S.th[c.id]===1).length;return'<label class="thchip"><input type="checkbox" value="'+k+'"'+(sel.has(k)?' checked':'')+'> '+CH[k]+' <small>'+kn+'/'+n.length+'</small></label>'}).join('')+'</div>'+
  '<p class="row"><button class="'+(mode==='cards'?'chk':'btn2')+'" id="tmc">🃏 '+L('Cartonașe','Flashcards')+'</button> <button class="'+(mode==='read'?'chk':'btn2')+'" id="tmr">📖 '+L('Citește tot','Read it all')+'</button> <label><input type="checkbox" id="tonly"'+(onlyNew?' checked':'')+'> '+L('doar ce nu știu încă','only what I don’t know yet')+'</label> <label><input type="checkbox" id="tstar"'+(star?' checked':'')+'> '+L('doar ★ (a picat la demo)','only ★ (came up in the demo)')+'</label></p>'+
  '<p class="hint">'+L('Știi ','You know ')+known()+' / '+CARDS.length+L(' cartonașe. Cartonașele sunt în engleză, ca examenul. ★ = a apărut în examenul demo oficial.',' cards. Cards are in English, like the exam. ★ = came up in the official demo exam.')+'</p></div></details>'}
function bind(){TB.querySelectorAll('.thchip input').forEach(c=>c.onchange=()=>{c.checked?sel.add(c.value):sel.delete(c.value);restart()});
  $('tall').onclick=()=>{sel=new Set(Object.keys(CH));restart()};$('tnone').onclick=()=>{sel=new Set();restart()};
  $('tmc').onclick=()=>{mode='cards';restart()};$('tmr').onclick=()=>{mode='read';render()};$('tonly').onchange=e=>{onlyNew=e.target.checked;restart()};$('tstar').onchange=e=>{star=e.target.checked;restart()}}
function restart(){deck=shuffle(pool());pos=0;flip=false;render()}
function render(){let h=top();
  if(mode==='read'){const p=pool();Object.keys(CH).filter(k=>p.some(c=>c[0]===k)).forEach(k=>{h+='<h3>'+CH[k]+'</h3><dl class="thlist">'+p.filter(c=>c[0]===k).map(c=>'<dt>'+(S.th[c.id]===1?'✓ ':'')+c[1]+'</dt><dd>'+c[2]+'</dd>').join('')+'</dl>'});if(!p.length)h+='<p>'+L('Niciun cartonaș pentru selecția asta.','No cards for this selection.')+'</p>'}
  else if(!deck.length)h+='<div class="qcard"><p>'+(pool().length?'':L('Niciun cartonaș pentru selecția asta. ','No cards for this selection. '))+(onlyNew&&!pool().length?L('Le știi pe toate! 🎉','You know them all! 🎉'):'')+'</p></div>';
  else if(pos>=deck.length){const k=deck.filter(c=>S.th[c.id]===1).length;h+='<div class="qcard"><h3 style="margin-top:0;border:0">'+L('Gata runda!','Round done!')+' '+k+' / '+deck.length+L(' știute',' known')+'</h3><p class="row"><button class="chk" id="tagain">'+L('Încă o rundă','Another round')+'</button> <button class="btn2" id="twrong">'+L('Doar ce nu am știut','Only the ones I missed')+'</button></p></div>'}
  else{const c=deck[pos];h+='<div class="thcard'+(flip?' fl':'')+'" id="tcard" tabindex="0"><div class="thmeta">'+CH[c[0]]+' · '+(pos+1)+' / '+deck.length+'</div><div class="thq">'+c[1]+'</div>'+(flip?'<div class="tha">'+c[2]+'</div>':'<div class="thhint">'+(touch?L('atinge cartonașul ca să-l întorci','tap the card to flip it'):L('click sau Space ca să întorci','click or Space to flip'))+'</div>')+(flip&&touch?'<div class="thhint">'+L('glisează → știam · ← nu știam','swipe → knew it · ← didn’t know')+'</div>':'')+'</div>'+
    '<div class="threte">'+(flip?'<button class="btn2" id="tno">✗ '+L('Nu știam','Didn’t know')+(touch?'':' (1)')+'</button><button class="chk" id="tyes">✓ '+L('Știam','Knew it')+(touch?'':' (2)')+'</button>':'<button class="chk" id="tflip">'+L('Întoarce','Flip')+(touch?'':' (Space)')+'</button>')+'</div>'}
  TB.innerHTML=h;tm(TB);bind();
  const ts=$('tset');if(ts)ts.addEventListener('toggle',()=>{setOpen=ts.open});
  const tc=$('tcard');if(tc){let x0=null,y0=0;tc.addEventListener('touchstart',e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});tc.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;if(flip&&Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)){e.preventDefault();mark(dx>0?1:0)}});tc.onclick=()=>{flip=!flip;render()}}if($('tflip'))$('tflip').onclick=()=>{flip=true;render()};
  if($('tyes'))$('tyes').onclick=()=>mark(1);if($('tno'))$('tno').onclick=()=>mark(0);
  if($('tagain'))$('tagain').onclick=restart;if($('twrong'))$('twrong').onclick=()=>{deck=shuffle(deck.filter(c=>S.th[c.id]!==1));pos=0;flip=false;render()}}
function mark(v){const c=deck[pos];S.th[c.id]=v;save();pos++;flip=false;render()}
document.addEventListener('keydown',e=>{if(!document.querySelector('#teorie.on')||mode!=='cards'||/INPUT|TEXTAREA/.test(document.activeElement.tagName))return;if(pos>=deck.length)return;
  if(e.code==='Space'){e.preventDefault();flip=!flip;render()}else if(flip&&e.key==='1')mark(0);else if(flip&&e.key==='2')mark(1)});
window.__theory={CARDS};
restart();
}}

function mathAll(){try{renderMathInElement(document.body,{delimiters:[{left:'\\[',right:'\\]',display:true},{left:'\\(',right:'\\)',display:false}],throwOnError:false});}catch(e){}trs();}
if(window.renderMathInElement)mathAll();else addEventListener('load',mathAll);
}
