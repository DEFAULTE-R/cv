export type Slide={label:string,image?:string,model?:string,caption:string,interactive?:string}
export type Project={key:string,title:string,category:string[],subtitle:string,poster:string,venue:string,body:string,slides:Slide[],highlights?:string[][],links?:string[][]}
export const projects:Project[]=[
{key:'amr',title:'Modular warehouse robot',category:['Robotics','Design'],subtitle:'Fusion · Generative design · FEA',poster:'amr.png',venue:'Smart India Hackathon 2026 · Smart Synergy',body:'I modelled a four-wheel mobile base and articulated arm in Fusion. Our team separated the jobs of carrying and retaining a tote so we could change the attachment without redesigning the chassis.',highlights:[['73.3%','Base mass reduction'],['9.6%','Jaw mass reduction'],['¼ scale','Printed prototype']],
slides:[
{label:'Assembly',image:'assembly.webp',caption:'The four-wheel drive base carries the arm on a common mounting plate. The coloured links show the path from the shoulder to the gripper.'},
{label:'Explode in 3D',model:'arm',caption:'Drag to orbit the arm or separate its parts with the slider. I reconstructed the display pose from individual Fusion components. Joint positions are illustrative.'},
{label:'Base',image:'optimization.png',caption:'I kept the mounting interfaces fixed during generative design. The ABS base went from 5.98 kg to 1.60 kg. The 73.3% reduction applies to this part alone.'},
{label:'Mesh',image:'mesh.png',caption:'The Fusion mesh follows the curved arm and wrist geometry. The small features near the joints are where I would check mesh sensitivity before relying on a peak stress.'},
{label:'FEA',image:'analysis.png',caption:'The team reported a 490.5 N load on the hybrid jaw study with a fixed mount. Predicted peak von Mises stress was 89.533 MPa, displacement 0.381 mm and minimum safety factor 2.312. These are static simulation results.'},
{label:'Prototype',image:'prototype.webp',caption:'I printed a quarter-scale prototype to examine the form and assembly. A scaled print cannot establish full-size load capacity.'}]},
{key:'baja',title:'BAJA roll cage',category:['Design','Simulation'],subtitle:'Chassis design · Structural analysis',poster:'baja.png',venue:'SAEISS BAJA 2027 · Design & Simulation',body:'I lead structural simulation for our BAJA team. I use the frame layout to identify how loads travel through the upper hoop, side rails and floor, then compare load cases in ANSYS Mechanical.',
slides:[{label:'3D chassis',model:'baja',caption:'Early chassis layout from the team’s STEP centreline sketch. The viewer uses a uniform tube radius to show the geometry. The later simulation revision differs from this layout.'},
{label:'Load cases',interactive:'loads',caption:'Preliminary equivalent-static studies on a later frame revision. Load distribution, connections, material properties and mesh convergence still need verification. The results do not establish crashworthiness.'}]},
{key:'laptop',title:'Laptop thermal mapping',category:['Simulation'],subtitle:'ANSYS Discovery · Heat transfer',poster:'heat.png',venue:'Thermal study · ANSYS Discovery',body:'I used a thermal model to locate the warmest region in a laptop assembly. The display side shows a concentrated hot spot while the lower enclosure stays closer to the cold end of the scale.',highlights:[['57.23 °C','Peak monitor value'],['22 °C','Lower scale limit']],
slides:[{label:'Thermal field',model:'heat',caption:'Rotate the model to compare surfaces. Colours come from the saved Discovery Explore field, resampled onto a lighter display mesh. The peak comes from the original simulation monitor.'},
{label:'Monitor',interactive:'monitor',caption:'Five saved maximum-temperature readings in index order. The horizontal axis is the saved monitor index. These readings do not represent elapsed time.'}]},
{key:'sentinel',title:'SENTINEL',category:['Robotics'],subtitle:'Sensor fusion · Machine monitoring',poster:'sentinel.png',venue:'LTTS TECHgium 10th Edition · Virtual POC round',body:'I lead the mechanical work on a retrofit monitoring concept for rotating machinery. We compare vibration against a baseline for each speed and load range, then use other signals to help separate brief disturbances from persistent faults.',
slides:[{label:'Concept',image:'sentinel.png',caption:'Our proposed node combines bearing vibration, temperature, motor current and rotational speed. The team advanced to the virtual proof-of-concept round. Rig testing is planned.'},
{label:'Alarm logic',interactive:'signals',caption:'Illustrative scenarios explain the proposed alert logic. These examples use synthetic signals and do not represent equipment test results.'}]},
{key:'weld',title:'Pressure vessel welding',category:['Simulation'],subtitle:'ANSYS · Thermal and structural response',venue:'ASME IMECE India Brain Bolt 2026 · Robo Rebels',poster:'ansys-deformation.jpg',body:'Our team investigated distortion in a welded pressure vessel. We compared the response to heat input and explored how much transverse shrinkage could be addressed by process changes and geometric compensation.',slides:[
{label:'Deformation',image:'ansys-deformation.jpg',caption:'The thermal and structural study helped us locate regions of predicted deformation near the circumferential weld. We reached the national final.'},
{label:'Heat input',image:'distortion-chart.jpg',caption:'I compared predicted distortion across heat inputs to understand how sensitive the vessel geometry was to process changes.'},
{label:'Shrinkage',image:'shrinkage-chart.png',caption:'Our comparison separated the effect of parameter optimization from the remaining compensation required. Values shown are model predictions.'}]},
{key:'parts',title:'Mechanical assemblies',category:['Design'],subtitle:'Fusion · SOLIDWORKS · Machine elements',poster:'screw.png',venue:'Machine elements · CAD studies',body:'I modelled common machine elements to study how their parts fit together, carry load and transmit motion. Select a part to inspect its geometry.',
slides:[
{label:'Screw jack',image:'screw.png',caption:'The handle turns the screw inside the housing, converting rotation to vertical travel. Fusion assembly.'},
{label:'Muff coupling',image:'muff.png',caption:'A sleeve connects two coaxial shafts. The key transfers torque between each shaft and the sleeve.'},
{label:'Bearing housing',image:'bearing.png',caption:'A split bearing housing allows access to the shaft without removing the base from its mounting surface.'},
{label:'Chain',interactive:'chain',caption:'SOLIDWORKS part previews from the chain assembly. Compare the link geometry and the two pin lengths.'},
{label:'Piston',interactive:'piston',caption:'SOLIDWORKS component studies. Select the piston, cylinder or connector to compare their mating features.'}],
links:[['Knuckle joint','https://a360.co/3TrNLkC'],['Shock absorber','https://a360.co/4xIEYss'],['Bench vice','https://a360.co/4hkhHag']]}
]
export const credentials=[
{title:"SOLIDWORKS Design Associate",short:"CSWA",id:"C-D5H9XVUNJR",date:"23 Dec 2026",img:"design",pdf:"design"},
{title:"SOLIDWORKS Simulation Associate",short:"CSWA-S",id:"C-9PBTWEVJRZ",date:"24 Dec 2026",img:"sim",pdf:"simulation"}
]
export const records=[
['Competitions',[
 ['2027','India Design Week','Selected for the grand finale'],
 ['2026','TN Skills · CNC Milling','Qualified for Level 2'],
 ['2026','Caterpillar Tech Challenge','OILIQ · Top 30 of 1,500+ teams'],
 ['2026','ASME Brain Bolt','National finalist · Top 15 of 300+ teams'],
 ['2025','ASME Brain Bolt','CFD automation sprint finalist']]],
['Research',[
 ['2026','Parametric CFD Investigation of Vehicle Drag Reduction','ASME IMECE India · Paper accepted'],
 ['2026','Edge-Based Predictive Diagnostics for Industrial Monitoring Systems','SAE APAC · Paper accepted']]],
['Leadership',[
 ['2027','SAEISS BAJA','Head of Design & Simulation · Simulation lead'],
 ['2026','SAEISS Electric Two Wheeler Design Challenge','Lead organizer for the finale at Saveetha'],
 ['2026','ASME Student Chapter','Treasurer']]]
] as const
