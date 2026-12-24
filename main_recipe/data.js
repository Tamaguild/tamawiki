const PATH = {
  items: "../items/",
  blocks: "../general/textures/",
  list: "../recipe/recipe_menu.html?page="
};

/*
const recipeTree = [ #wtfamilookingat
  {
    id: "blocks",
    label: "Blocks",
    expanded: true,
    children: [
      {
        id: "wool",
        label: "Wool",
        expanded: true,
        children: [
          {
            id: "buh",
            label: "Buh",
            title: "Buh",
            image: "../items/vanilla/images/white_wool.png",
            rarity: "",
            trades: [],
            tips: [],
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/white_wool.png", "", "",
                  "../items/vanilla/images/white_wool.png", "", "",
                  "../items/vanilla/images/white_wool.png", "", ""
                ],
                names: [
                  "Black Wool", "", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  PATH.list + "tesuchi_scales","","",
                  PATH.list + "","","",        
                  PATH.list + "","",""
                ],
                output: "../items/vanilla/images/white_wool.png",
                outputName: "Black Wool",
                outputLink: PATH.list + "1"
              },

            ],

            brewings: [
              {
                slots: [
                  { image: "../items/vanilla/images/white_wool.png", name: "1", link: PATH.list + "1", x: -38, y: 0 },
                  { image: "../items/vanilla/images/white_wool.png", name: "2", link: PATH.list + "1", x: 140, y: 0 },
                  { image: "../items/vanilla/images/white_wool.png", name: "3", link: PATH.list + "1", x: 75, y: 97 },
                  { image: "../items/vanilla/images/white_wool.png", name: "4", link: PATH.list + "1", x: 205, y: 97 },
                  { image: "../items/vanilla/images/white_wool.png", name: "5", link: PATH.list + "1", x: 140, y: 118 }
                ],
              },

            ],

            furnaces: [
              {
                slots: [
                  { image: "../items/vanilla/images/white_wool.png", name: "1", link: PATH.list + "1", x: 74, y: 0 },
                  { image: "../items/vanilla/images/white_wool.png", name: "2", link: PATH.list + "1", x: 74, y: 105 },
                  { image: "../items/vanilla/images/white_wool.png", name: "3", link: PATH.list + "1", x: 244, y: 53 },
                ],
              },

            ],

            blasts: [
              {
                slots: [
                  { image: "../items/vanilla/images/white_wool.png", name: "1", link: PATH.list + "1", x: 74, y: 0 },
                  { image: "../items/vanilla/images/white_wool.png", name: "2", link: PATH.list + "1", x: 74, y: 105 },
                  { image: "../items/vanilla/images/white_wool.png", name: "3", link: PATH.list + "1", x: 244, y: 53 },
                ],
              },

            ],
          },
          
        ]
      }
    ]
  }
];
*/

export const recipeTree = [
  {
    id: "blocks",
    label: "Blocks",
    children: [
      {
        id: "coral",
        label: "Coral",
        children: [
          {
            id: "brain coral",
            label: "Brain Coral",
            tips: {
              text: "La tip",
              image: "../avatar/erm_pigeon.png"
            },
            recipes: [
              {
                grid: [
                  "../items/mob_drops/images/ashimite_antlers.png", "../items/vanilla/images/pink_dye.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Ashimite Antlers", "Pink Dye", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  PATH.list + "ashimite_antlers","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/brain_coral.png",
                outputName: "Brain Coral",
                outputLink: ""
              },
            ],
          },
          {
            id: "brain coral block",
            label: "Brain Coral Block",
            recipes: [
              {
                grid: [
                  "", "../items/mob_drops/images/ashimite_antlers.png", "",
                  "../items/mob_drops/images/ashimite_antlers.png", "../items/vanilla/images/pink_dye.png", "../items/mob_drops/images/ashimite_antlers.png",
                  "", "../items/mob_drops/images/ashimite_antlers.png", ""
                ],
                names: [
                  "", "Ashimite Antlers", "",
                  "Ashimite Antlers", "Pink Dye", "Ashimite Antlers",
                  "", "Ashimite Antlers", ""
                ],
                links: [
                  "", PATH.list + "ashimite_antlers","",
                  PATH.list + "ashimite_antlers","", PATH.list + "ashimite_antlers",
                  "", PATH.list + "ashimite_antlers",""
                ],
                output: "../items/vanilla/images/brain_coral_block.png",
                outputName: "Brain Coral Block",
                outputLink: ""
              },
            ],
          },
          {
            id: "brain coral fan",
            label: "Brain Coral Fan",
            recipes: [
              {
                grid: [
                  "../items/custom_items/knife.png", "../items/vanilla/images/brain_coral.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Knife", "Brain Coral", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/brain_coral_fan.png",
                outputName: "Brain Coral Fan (4)",
                outputLink: ""
              },
            ],
          },
          {
            id: "bubble coral",
            label: "Bubble Coral",
            recipes: [
              {
                grid: [
                  "../items/mob_drops/images/ashimite_antlers.png", "../items/vanilla/images/purple_dye.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Ashimite Antlers", "Purple Dye", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  PATH.list + "ashimite_antlers","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/bubble_coral.png",
                outputName: "Bubble Coral",
                outputLink: ""
              },
              {
                grid: [
                  "../items/mob_drops/images/ashimite_antlers.png", "../items/vanilla/images/magenta_dye.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Ashimite Antlers", "Magenta Dye", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  PATH.list + "ashimite_antlers","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/bubble_coral.png",
                outputName: "Bubble Coral",
                outputLink: ""
              },
            ],
          },
          {
            id: "bubble coral block",
            label: "Bubble Coral Block",
            recipes: [
              {
                grid: [
                  "", "../items/mob_drops/images/ashimite_antlers.png", "",
                  "../items/mob_drops/images/ashimite_antlers.png", "../items/vanilla/images/purple_dye.png", "../items/mob_drops/images/ashimite_antlers.png",
                  "", "../items/mob_drops/images/ashimite_antlers.png", ""
                ],
                names: [
                  "", "Ashimite Antlers", "",
                  "Ashimite Antlers", "Purple Dye", "Ashimite Antlers",
                  "", "Ashimite Antlers", ""
                ],
                links: [
                  "", PATH.list + "ashimite_antlers","",
                  PATH.list + "ashimite_antlers","", PATH.list + "ashimite_antlers",
                  "", PATH.list + "ashimite_antlers",""
                ],
                output: "../items/vanilla/images/bubble_coral_block.png",
                outputName: "Bubble Coral Block",
                outputLink: ""
              },
              {
                grid: [
                  "", "../items/mob_drops/images/ashimite_antlers.png", "",
                  "../items/mob_drops/images/ashimite_antlers.png", "../items/vanilla/images/magenta_dye.png", "../items/mob_drops/images/ashimite_antlers.png",
                  "", "../items/mob_drops/images/ashimite_antlers.png", ""
                ],
                names: [
                  "", "Ashimite Antlers", "",
                  "Ashimite Antlers", "Magenta Dye", "Ashimite Antlers",
                  "", "Ashimite Antlers", ""
                ],
                links: [
                  "", PATH.list + "ashimite_antlers","",
                  PATH.list + "ashimite_antlers","", PATH.list + "ashimite_antlers",
                  "", PATH.list + "ashimite_antlers",""
                ],
                output: "../items/vanilla/images/bubble_coral_block.png",
                outputName: "Bubble Coral Block",
                outputLink: ""
              },
            ],
          },
          {
            id: "bubble coral fan",
            label: "Bubble Coral Fan",
            recipes: [
              {
                grid: [
                  "../items/custom_items/knife.png", "../items/vanilla/images/bubble_coral.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Knife", "Bubble Coral", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  PATH.list + "","","",
                  PATH.list + "","","",
                  PATH.list + "","",""
                ],
                output: "../items/vanilla/images/bubble_coral_fan.png",
                outputName: "Bubble Coral Fan (4)",
                outputLink: ""
              },
            ],
          },
          {
            id: "dead brain coral",
            label: "Dead Brain Coral",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/brain_coral.png", "../items/vanilla/images/brain_coral.png", "../items/vanilla/images/brain_coral.png",
                  "../items/vanilla/images/brain_coral.png", "../items/vanilla/images/cobweb.png", "../items/vanilla/images/brain_coral.png",
                  "../items/vanilla/images/brain_coral.png", "../items/vanilla/images/brain_coral.png", "../items/vanilla/images/brain_coral.png"
                ],
                names: [
                  "Brain Coral", "Brain Coral", "Brain Coral",
                  "Brain Coral", "Cobweb", "Brain Coral",
                  "Brain Coral", "Brain Coral", "Brain Coral"
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/dead_brain_coral.png",
                outputName: "Dead Brain Coral (8)",
                outputLink: ""
              },
            ],
          },
          {
            id: "dead brain coral block",
            label: "Dead Brain Coral Block",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/brain_coral_block.png", "../items/vanilla/images/brain_coral_block.png", "../items/vanilla/images/brain_coral_block.png",
                  "../items/vanilla/images/brain_coral_block.png", "../items/vanilla/images/cobweb.png", "../items/vanilla/images/brain_coral_block.png",
                  "../items/vanilla/images/brain_coral_block.png", "../items/vanilla/images/brain_coral_block.png", "../items/vanilla/images/brain_coral_block.png"
                ],
                names: [
                  "Brain Coral Block", "Brain Coral Block", "Brain Coral Block",
                  "Brain Coral Block", "Cobweb", "Brain Coral Block",
                  "Brain Coral Block", "Brain Coral Block", "Brain Coral Block"
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/dead_brain_coral_block.png",
                outputName: "Dead Brain Coral Block (8)",
                outputLink: ""
              },
            ],
          },
          {
            id: "dead brain coral fan",
            label: "Dead Brain Coral Fan",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/brain_coral_fan.png", "../items/vanilla/images/brain_coral_fan.png", "../items/vanilla/images/brain_coral_fan.png",
                  "../items/vanilla/images/brain_coral_fan.png", "../items/vanilla/images/cobweb.png", "../items/vanilla/images/brain_coral_fan.png",
                  "../items/vanilla/images/brain_coral_fan.png", "../items/vanilla/images/brain_coral_fan.png", "../items/vanilla/images/brain_coral_fan.png"
                ],
                names: [
                  "Brain Coral Fan", "Brain Coral Fan", "Brain Coral Fan",
                  "Brain Coral Fan", "Cobweb", "Brain Coral Fan",
                  "Brain Coral Fan", "Brain Coral Fan", "Brain Coral Fan"
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/dead_brain_coral_fan.png",
                outputName: "Dead Brain Coral Fan (8)",
                outputLink: ""
              },
            ],
          },
          {
            id: "dead bubble coral",
            label: "Dead Bubble Coral",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/bubble_coral.png", "../items/vanilla/images/bubble_coral.png", "../items/vanilla/images/bubble_coral.png",
                  "../items/vanilla/images/bubble_coral.png", "../items/vanilla/images/cobweb.png", "../items/vanilla/images/bubble_coral.png",
                  "../items/vanilla/images/bubble_coral.png", "../items/vanilla/images/bubble_coral.png", "../items/vanilla/images/bubble_coral.png"
                ],
                names: [
                  "Bubble Coral", "Bubble Coral", "Bubble Coral",
                  "Bubble Coral", "Cobweb", "Bubble Coral",
                  "Bubble Coral", "Bubble Coral", "Bubble Coral"
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/dead_bubble_coral.png",
                outputName: "Dead Bubble Coral (8)",
                outputLink: ""
              },
            ],
          },
          {
            id: "dead bubble coral block",
            label: "Dead Bubble Coral Block",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/bubble_coral_block.png", "../items/vanilla/images/bubble_coral_block.png", "../items/vanilla/images/bubble_coral_block.png",
                  "../items/vanilla/images/bubble_coral_block.png", "../items/vanilla/images/cobweb.png", "../items/vanilla/images/bubble_coral_block.png",
                  "../items/vanilla/images/bubble_coral_block.png", "../items/vanilla/images/bubble_coral_block.png", "../items/vanilla/images/bubble_coral_block.png"
                ],
                names: [
                  "Bubble Coral Block", "Bubble Coral Block", "Bubble Coral Block",
                  "Bubble Coral Block", "Cobweb", "Bubble Coral Block",
                  "Bubble Coral Block", "Bubble Coral Block", "Bubble Coral Block"
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/dead_bubble_coral_block.png",
                outputName: "Dead Bubble Coral Block (8)",
                outputLink: ""
              },
            ],
          },
          {
            id: "dead bubble coral fan",
            label: "Dead Bubble Coral Fan",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/bubble_coral_fan.png", "../items/vanilla/images/bubble_coral_fan.png", "../items/vanilla/images/bubble_coral_fan.png",
                  "../items/vanilla/images/bubble_coral_fan.png", "../items/vanilla/images/cobweb.png", "../items/vanilla/images/bubble_coral_fan.png",
                  "../items/vanilla/images/bubble_coral_fan.png", "../items/vanilla/images/bubble_coral_fan.png", "../items/vanilla/images/bubble_coral_fan.png"
                ],
                names: [
                  "Bubble Coral Fan", "Bubble Coral Fan", "Bubble Coral Fan",
                  "Bubble Coral Fan", "Cobweb", "Bubble Coral Fan",
                  "Bubble Coral Fan", "Bubble Coral Fan", "Bubble Coral Fan"
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/dead_bubble_coral_fan.png",
                outputName: "Dead Bubble Coral Fan (8)",
                outputLink: ""
              },
            ],
          },
          {
            id: "dead fire coral",
            label: "Dead Fire Coral",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/fire_coral.png", "../items/vanilla/images/fire_coral.png", "../items/vanilla/images/fire_coral.png",
                  "../items/vanilla/images/fire_coral.png", "../items/vanilla/images/cobweb.png", "../items/vanilla/images/fire_coral.png",
                  "../items/vanilla/images/fire_coral.png", "../items/vanilla/images/fire_coral.png", "../items/vanilla/images/fire_coral.png"
                ],
                names: [
                  "Fire Coral", "Fire Coral", "Fire Coral",
                  "Fire Coral", "Cobweb", "Fire Coral",
                  "Fire Coral", "Fire Coral", "Fire Coral"
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/dead_fire_coral.png",
                outputName: "Dead Fire Coral (8)",
                outputLink: ""
              },
            ],
          },
          {
            id: "dead fire coral block",
            label: "Dead Fire Coral Block",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/fire_coral_block.png", "../items/vanilla/images/fire_coral_block.png", "../items/vanilla/images/fire_coral_block.png",
                  "../items/vanilla/images/fire_coral_block.png", "../items/vanilla/images/cobweb.png", "../items/vanilla/images/fire_coral_block.png",
                  "../items/vanilla/images/fire_coral_block.png", "../items/vanilla/images/fire_coral_block.png", "../items/vanilla/images/fire_coral_block.png"
                ],
                names: [
                  "Fire Coral Block", "Fire Coral Block", "Fire Coral Block",
                  "Fire Coral Block", "Cobweb", "Fire Coral Block",
                  "Fire Coral Block", "Fire Coral Block", "Fire Coral Block"
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/dead_fire_coral_block.png",
                outputName: "Dead Fire Coral Block (8)",
                outputLink: ""
              },
            ],
          },
          {
            id: "dead fire coral fan",
            label: "Dead Fire Coral Fan",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/fire_coral_fan.png", "../items/vanilla/images/fire_coral_fan.png", "../items/vanilla/images/fire_coral_fan.png",
                  "../items/vanilla/images/fire_coral_fan.png", "../items/vanilla/images/cobweb.png", "../items/vanilla/images/fire_coral_fan.png",
                  "../items/vanilla/images/fire_coral_fan.png", "../items/vanilla/images/fire_coral_fan.png", "../items/vanilla/images/fire_coral_fan.png"
                ],
                names: [
                  "Fire Coral Fan", "Fire Coral Fan", "Fire Coral Fan",
                  "Fire Coral Fan", "Cobweb", "Fire Coral Fan",
                  "Fire Coral Fan", "Fire Coral Fan", "Fire Coral Fan"
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/dead_fire_coral_fan.png",
                outputName: "Dead Fire Coral Fan (8)",
                outputLink: ""
              },
            ],
          },
          {
            id: "dead horn coral",
            label: "Dead Horn Coral",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/horn_coral.png", "../items/vanilla/images/horn_coral.png", "../items/vanilla/images/horn_coral.png",
                  "../items/vanilla/images/horn_coral.png", "../items/vanilla/images/cobweb.png", "../items/vanilla/images/horn_coral.png",
                  "../items/vanilla/images/horn_coral.png", "../items/vanilla/images/horn_coral.png", "../items/vanilla/images/horn_coral.png"
                ],
                names: [
                  "Horn Coral", "Horn Coral", "Horn Coral",
                  "Horn Coral", "Cobweb", "Horn Coral",
                  "Horn Coral", "Horn Coral", "Horn Coral"
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/dead_horn_coral.png",
                outputName: "Dead Horn Coral (8)",
                outputLink: ""
              },
            ],
          },
          {
            id: "dead horn coral block",
            label: "Dead Horn Coral Block",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/horn_coral_block.png", "../items/vanilla/images/horn_coral_block.png", "../items/vanilla/images/horn_coral_block.png",
                  "../items/vanilla/images/horn_coral_block.png", "../items/vanilla/images/cobweb.png", "../items/vanilla/images/horn_coral_block.png",
                  "../items/vanilla/images/horn_coral_block.png", "../items/vanilla/images/horn_coral_block.png", "../items/vanilla/images/horn_coral_block.png"
                ],
                names: [
                  "Horn Coral Block", "Horn Coral Block", "Horn Coral Block",
                  "Horn Coral Block", "Cobweb", "Horn Coral Block",
                  "Horn Coral Block", "Horn Coral Block", "Horn Coral Block"
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/dead_horn_coral_block.png",
                outputName: "Dead Horn Coral Block (8)",
                outputLink: ""
              },
            ],
          },
          {
            id: "dead horn coral fan",
            label: "Dead Horn Coral Fan",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/horn_coral_fan.png", "../items/vanilla/images/horn_coral_fan.png", "../items/vanilla/images/horn_coral_fan.png",
                  "../items/vanilla/images/horn_coral_fan.png", "../items/vanilla/images/cobweb.png", "../items/vanilla/images/horn_coral_fan.png",
                  "../items/vanilla/images/horn_coral_fan.png", "../items/vanilla/images/horn_coral_fan.png", "../items/vanilla/images/horn_coral_fan.png"
                ],
                names: [
                  "Horn Coral Fan", "Horn Coral Fan", "Horn Coral Fan",
                  "Horn Coral Fan", "Cobweb", "Horn Coral Fan",
                  "Horn Coral Fan", "Horn Coral Fan", "Horn Coral Fan"
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/dead_horn_coral_fan.png",
                outputName: "Dead Horn Coral Fan (8)",
                outputLink: ""
              },
            ],
          },
          {
            id: "dead tube coral",
            label: "Dead Tube Coral",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/tube_coral.png", "../items/vanilla/images/tube_coral.png", "../items/vanilla/images/tube_coral.png",
                  "../items/vanilla/images/tube_coral.png", "../items/vanilla/images/cobweb.png", "../items/vanilla/images/tube_coral.png",
                  "../items/vanilla/images/tube_coral.png", "../items/vanilla/images/tube_coral.png", "../items/vanilla/images/tube_coral.png"
                ],
                names: [
                  "Tube Coral", "Tube Coral", "Tube Coral",
                  "Tube Coral", "Cobweb", "Tube Coral",
                  "Tube Coral", "Tube Coral", "Tube Coral"
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/dead_tube_coral.png",
                outputName: "Dead Tube Coral (8)",
                outputLink: ""
              },
            ],
          },
          {
            id: "dead tube coral block",
            label: "Dead Tube Coral Block",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/tube_coral_block.png", "../items/vanilla/images/tube_coral_block.png", "../items/vanilla/images/tube_coral_block.png",
                  "../items/vanilla/images/tube_coral_block.png", "../items/vanilla/images/cobweb.png", "../items/vanilla/images/tube_coral_block.png",
                  "../items/vanilla/images/tube_coral_block.png", "../items/vanilla/images/tube_coral_block.png", "../items/vanilla/images/tube_coral_block.png"
                ],
                names: [
                  "Tube Coral Block", "Tube Coral Block", "Tube Coral Block",
                  "Tube Coral Block", "Cobweb", "Tube Coral Block",
                  "Tube Coral Block", "Tube Coral Block", "Tube Coral Block"
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/dead_tube_coral_block.png",
                outputName: "Dead Tube Coral Block (8)",
                outputLink: ""
              },
            ],
          },
          {
            id: "dead tube coral fan",
            label: "Dead Tube Coral Fan",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/tube_coral_fan.png", "../items/vanilla/images/tube_coral_fan.png", "../items/vanilla/images/tube_coral_fan.png",
                  "../items/vanilla/images/tube_coral_fan.png", "../items/vanilla/images/cobweb.png", "../items/vanilla/images/tube_coral_fan.png",
                  "../items/vanilla/images/tube_coral_fan.png", "../items/vanilla/images/tube_coral_fan.png", "../items/vanilla/images/tube_coral_fan.png"
                ],
                names: [
                  "Tube Coral Fan", "Tube Coral Fan", "Tube Coral Fan",
                  "Tube Coral Fan", "Cobweb", "Tube Coral Fan",
                  "Tube Coral Fan", "Tube Coral Fan", "Tube Coral Fan"
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/dead_tube_coral_fan.png",
                outputName: "Dead Tube Coral Fan (8)",
                outputLink: ""
              },
            ],
          },
          {
            id: "fire coral",
            label: "Fire Coral",
            recipes: [
              {
                grid: [
                  "../items/mob_drops/images/ashimite_antlers.png", "../items/vanilla/images/red_dye.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Ashimite Antlers", "Red Dye", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  PATH.list + "ashimite_antlers","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/fire_coral.png",
                outputName: "Fire Coral",
                outputLink: ""
              },
            ],
          },
          {
            id: "fire coral block",
            label: "Fire Coral Block",
            recipes: [
              {
                grid: [
                  "", "../items/mob_drops/images/ashimite_antlers.png", "",
                  "../items/mob_drops/images/ashimite_antlers.png", "../items/vanilla/images/red_dye.png", "../items/mob_drops/images/ashimite_antlers.png",
                  "", "../items/mob_drops/images/ashimite_antlers.png", ""
                ],
                names: [
                  "", "Ashimite Antlers", "",
                  "Ashimite Antlers", "Red Dye", "Ashimite Antlers",
                  "", "Ashimite Antlers", ""
                ],
                links: [
                  "", PATH.list + "ashimite_antlers","",
                  PATH.list + "ashimite_antlers","", PATH.list + "ashimite_antlers",
                  "", PATH.list + "ashimite_antlers",""
                ],
                output: "../items/vanilla/images/fire_coral_block.png",
                outputName: "Fire Coral Block",
                outputLink: ""
              },
            ],
          },
          {
            id: "fire coral fan",
            label: "Fire Coral Fan",
            recipes: [
              {
                grid: [
                  "../items/custom_items/knife.png", "../items/vanilla/images/fire_coral.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Knife", "Fire Coral", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/fire_coral_fan.png",
                outputName: "Fire Coral Fan (4)",
                outputLink: ""
              },
            ],
          },
          {
            id: "horn coral",
            label: "Horn Coral",
            recipes: [
              {
                grid: [
                  "../items/mob_drops/images/ashimite_antlers.png", "../items/vanilla/images/yellow_dye.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Ashimite Antlers", "Yellow Dye", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  PATH.list + "ashimite_antlers","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/horn_coral.png",
                outputName: "Horn Coral",
                outputLink: ""
              },
            ],
          },
          {
            id: "horn coral block",
            label: "Horn Coral Block",
            recipes: [
              {
                grid: [
                  "", "../items/mob_drops/images/ashimite_antlers.png", "",
                  "../items/mob_drops/images/ashimite_antlers.png", "../items/vanilla/images/yellow_dye.png", "../items/mob_drops/images/ashimite_antlers.png",
                  "", "../items/mob_drops/images/ashimite_antlers.png", ""
                ],
                names: [
                  "", "Ashimite Antlers", "",
                  "Ashimite Antlers", "Yellow Dye", "Ashimite Antlers",
                  "", "Ashimite Antlers", ""
                ],
                links: [
                  "", PATH.list + "ashimite_antlers","",
                  PATH.list + "ashimite_antlers","", PATH.list + "ashimite_antlers",
                  "", PATH.list + "ashimite_antlers",""
                ],
                output: "../items/vanilla/images/horn_coral_block.png",
                outputName: "Horn Coral Block",
                outputLink: ""
              },
            ],
          },
          {
            id: "tube coral",
            label: "Tube Coral",
            recipes: [
              {
                grid: [
                  "../items/mob_drops/images/ashimite_antlers.png", "../items/vanilla/images/blue_dye.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Ashimite Antlers", "Blue Dye", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  PATH.list + "ashimite_antlers","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/tube_coral.png",
                outputName: "Tube Coral",
                outputLink: ""
              },
              {
                grid: [
                  "../items/mob_drops/images/ashimite_antlers.png", "../items/vanilla/images/cyan_dye.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Ashimite Antlers", "Cyan Dye", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  PATH.list + "ashimite_antlers","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/tube_coral.png",
                outputName: "Tube Coral",
                outputLink: ""
              },
            ],
          },
          {
            id: "tube coral block",
            label: "Tube Coral Block",
            recipes: [
              {
                grid: [
                  "", "../items/mob_drops/images/ashimite_antlers.png", "",
                  "../items/mob_drops/images/ashimite_antlers.png", "../items/vanilla/images/blue_dye.png", "../items/mob_drops/images/ashimite_antlers.png",
                  "", "../items/mob_drops/images/ashimite_antlers.png", ""
                ],
                names: [
                  "", "Ashimite Antlers", "",
                  "Ashimite Antlers", "Blue Dye", "Ashimite Antlers",
                  "", "Ashimite Antlers", ""
                ],
                links: [
                  "", PATH.list + "ashimite_antlers","",
                  PATH.list + "ashimite_antlers","", PATH.list + "ashimite_antlers",
                  "", PATH.list + "ashimite_antlers",""
                ],
                output: "../items/vanilla/images/tube_coral_block.png",
                outputName: "Tube Coral Block",
                outputLink: ""
              },
              {
                grid: [
                  "", "../items/mob_drops/images/ashimite_antlers.png", "",
                  "../items/mob_drops/images/ashimite_antlers.png", "../items/vanilla/images/cyan_dye.png", "../items/mob_drops/images/ashimite_antlers.png",
                  "", "../items/mob_drops/images/ashimite_antlers.png", ""
                ],
                names: [
                  "", "Ashimite Antlers", "",
                  "Ashimite Antlers", "Cyan Dye", "Ashimite Antlers",
                  "", "Ashimite Antlers", ""
                ],
                links: [
                  "", PATH.list + "ashimite_antlers","",
                  PATH.list + "ashimite_antlers","", PATH.list + "ashimite_antlers",
                  "", PATH.list + "ashimite_antlers",""
                ],
                output: "../items/vanilla/images/tube_coral_block.png",
                outputName: "Tube Coral Block",
                outputLink: ""
              },
            ],
          },
          {
            id: "tube coral fan",
            label: "Tube Coral Fan",
            recipes: [
              {
                grid: [
                  "../items/custom_items/knife.png", "../items/vanilla/images/tube_coral.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Knife", "Tube Coral", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/tube_coral_fan.png",
                outputName: "Tube Coral Fan (4)",
                outputLink: ""
              },
            ],
          },
        ]
      },
      {
        id: "string",
        label: "String",
        children: [
          {
            id: "stringbuh",
            label: "String",
            recipes: [
              {
                grid: [
                  "../items/mob_drops/images/silkfang_silk.png", "", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Silkfang Silk", "", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  PATH.list + "silkfang_silk","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/string.png",
                outputName: "String",
                outputLink: ""
              },
              {
                grid: [
                  "../items/mob_drops/images/stinger_wing.png", "", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Stinger Wing", "", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  PATH.list + "stinger_wing","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/string.png",
                outputName: "String",
                outputLink: ""
              },
              {
                grid: [
                  "../items/mob_drops/images/kuongatari_silk.png", "", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Kuongatari Silk", "", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  PATH.list + "kuongatari_silk","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/string.png",
                outputName: "String",
                outputLink: ""
              },
            ],
          },
        ]
      },
      {
        id: "terracotta",
        label: "Terracotta",
        children: [
          {
            id: "dye black terracotta",
            label: "Dye Black Terracotta",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png",
                  "../items/vanilla/images/terracotta.png", "../items/vanilla/images/black_dye.png", "../items/vanilla/images/terracotta.png",
                  "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png"
                ],
                names: [
                  "Terracotta", "Terracotta", "Terracotta",
                  "Terracotta", "Black Dye", "Terracotta",
                  "Terracotta", "Terracotta", "Terracotta"
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/black_terracotta.png",
                outputName: "Black Terracotta (8)",
                outputLink: ""
              },
            ],
          },
          {
            id: "dye blue terracotta",
            label: "Dye Blue Terracotta",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png",
                  "../items/vanilla/images/terracotta.png", "../items/vanilla/images/blue_dye.png", "../items/vanilla/images/terracotta.png",
                  "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png"
                ],
                names: [
                  "Terracotta", "Terracotta", "Terracotta",
                  "Terracotta", "Blue Dye", "Terracotta",
                  "Terracotta", "Terracotta", "Terracotta"
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/blue_terracotta.png",
                outputName: "Blue Terracotta (8)",
                outputLink: ""
              },
            ],
          },
          {
            id: "dye brown terracotta",
            label: "Dye Brown Terracotta",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png",
                  "../items/vanilla/images/terracotta.png", "../items/vanilla/images/brown_dye.png", "../items/vanilla/images/terracotta.png",
                  "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png"
                ],
                names: [
                  "Terracotta", "Terracotta", "Terracotta",
                  "Terracotta", "Brown Dye", "Terracotta",
                  "Terracotta", "Terracotta", "Terracotta"
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/brown_terracotta.png",
                outputName: "Brown Terracotta (8)",
                outputLink: ""
              },
            ],
          },
          {
            id: "dye cyan terracotta",
            label: "Dye Cyan Terracotta",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png",
                  "../items/vanilla/images/terracotta.png", "../items/vanilla/images/cyan_dye.png", "../items/vanilla/images/terracotta.png",
                  "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png"
                ],
                names: [
                  "Terracotta", "Terracotta", "Terracotta",
                  "Terracotta", "Cyan Dye", "Terracotta",
                  "Terracotta", "Terracotta", "Terracotta"
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/cyan_terracotta.png",
                outputName: "Cyan Terracotta (8)",
                outputLink: ""
              },
            ],
          },
          {
            id: "dye gray terracotta",
            label: "Dye Gray Terracotta",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png",
                  "../items/vanilla/images/terracotta.png", "../items/vanilla/images/gray_dye.png", "../items/vanilla/images/terracotta.png",
                  "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png"
                ],
                names: [
                  "Terracotta", "Terracotta", "Terracotta",
                  "Terracotta", "Gray Dye", "Terracotta",
                  "Terracotta", "Terracotta", "Terracotta"
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/gray_terracotta.png",
                outputName: "Gray Terracotta (8)",
                outputLink: ""
              },
            ],
          },
          {
            id: "dye green terracotta",
            label: "Dye Green Terracotta",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png",
                  "../items/vanilla/images/terracotta.png", "../items/vanilla/images/green_dye.png", "../items/vanilla/images/terracotta.png",
                  "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png"
                ],
                names: [
                  "Terracotta", "Terracotta", "Terracotta",
                  "Terracotta", "Green Dye", "Terracotta",
                  "Terracotta", "Terracotta", "Terracotta"
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/green_terracotta.png",
                outputName: "Green Terracotta (8)",
                outputLink: ""
              },
            ],
          },
          {
            id: "dye light blue terracotta",
            label: "Dye Light Blue Terracotta",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png",
                  "../items/vanilla/images/terracotta.png", "../items/vanilla/images/light_blue_dye.png", "../items/vanilla/images/terracotta.png",
                  "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png"
                ],
                names: [
                  "Terracotta", "Terracotta", "Terracotta",
                  "Terracotta", "Light Blue Dye", "Terracotta",
                  "Terracotta", "Terracotta", "Terracotta"
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/light_blue_terracotta.png",
                outputName: "Light Blue Terracotta (8)",
                outputLink: ""
              },
            ],
          },
          {
            id: "dye light gray terracotta",
            label: "Dye Light Gray Terracotta",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png",
                  "../items/vanilla/images/terracotta.png", "../items/vanilla/images/light_gray_dye.png", "../items/vanilla/images/terracotta.png",
                  "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png"
                ],
                names: [
                  "Terracotta", "Terracotta", "Terracotta",
                  "Terracotta", "Light Gray Dye", "Terracotta",
                  "Terracotta", "Terracotta", "Terracotta"
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/light_gray_terracotta.png",
                outputName: "Light Gray Terracotta (8)",
                outputLink: ""
              },
            ],
          },
          {
            id: "dye lime terracotta",
            label: "Dye Lime Terracotta",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png",
                  "../items/vanilla/images/terracotta.png", "../items/vanilla/images/lime_dye.png", "../items/vanilla/images/terracotta.png",
                  "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png"
                ],
                names: [
                  "Terracotta", "Terracotta", "Terracotta",
                  "Terracotta", "Lime Dye", "Terracotta",
                  "Terracotta", "Terracotta", "Terracotta"
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/lime_terracotta.png",
                outputName: "Lime Terracotta (8)",
                outputLink: ""
              },
              {
                grid: [
                  "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png",
                  "../items/vanilla/images/terracotta.png", "../items/mob_drops/images/kuongatari_juice.png", "../items/vanilla/images/terracotta.png",
                  "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png"
                ],
                names: [
                  "Terracotta", "Terracotta", "Terracotta",
                  "Terracotta", "Kuongatari Juice", "Terracotta",
                  "Terracotta", "Terracotta", "Terracotta"
                ],
                links: [
                  "","","",
                  "", PATH.list + "kuongatari_juice","",
                  "","",""
                ],
                output: "../items/vanilla/images/lime_terracotta.png",
                outputName: "Lime Terracotta (8)",
                outputLink: ""
              },
            ],
          },
          {
            id: "dye magenta terracotta",
            label: "Dye Magenta Terracotta",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png",
                  "../items/vanilla/images/terracotta.png", "../items/vanilla/images/magenta_dye.png", "../items/vanilla/images/terracotta.png",
                  "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png"
                ],
                names: [
                  "Terracotta", "Terracotta", "Terracotta",
                  "Terracotta", "Magenta Dye", "Terracotta",
                  "Terracotta", "Terracotta", "Terracotta"
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/magenta_terracotta.png",
                outputName: "Magenta Terracotta (8)",
                outputLink: ""
              },
            ],
          },
          {
            id: "dye orange terracotta",
            label: "Dye Orange Terracotta",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png",
                  "../items/vanilla/images/terracotta.png", "../items/vanilla/images/orange_dye.png", "../items/vanilla/images/terracotta.png",
                  "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png"
                ],
                names: [
                  "Terracotta", "Terracotta", "Terracotta",
                  "Terracotta", "Orange Dye", "Terracotta",
                  "Terracotta", "Terracotta", "Terracotta"
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/orange_terracotta.png",
                outputName: "Orange Terracotta (8)",
                outputLink: ""
              },
            ],
          },
          {
            id: "dye pink terracotta",
            label: "Dye Pink Terracotta",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png",
                  "../items/vanilla/images/terracotta.png", "../items/vanilla/images/pink_dye.png", "../items/vanilla/images/terracotta.png",
                  "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png"
                ],
                names: [
                  "Terracotta", "Terracotta", "Terracotta",
                  "Terracotta", "Pink Dye", "Terracotta",
                  "Terracotta", "Terracotta", "Terracotta"
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/pink_terracotta.png",
                outputName: "Pink Terracotta (8)",
                outputLink: ""
              },
            ],
          },
          {
            id: "dye purple terracotta",
            label: "Dye Purple Terracotta",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png",
                  "../items/vanilla/images/terracotta.png", "../items/vanilla/images/purple_dye.png", "../items/vanilla/images/terracotta.png",
                  "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png"
                ],
                names: [
                  "Terracotta", "Terracotta", "Terracotta",
                  "Terracotta", "Purple Dye", "Terracotta",
                  "Terracotta", "Terracotta", "Terracotta"
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/purple_terracotta.png",
                outputName: "Purple Terracotta (8)",
                outputLink: ""
              },
            ],
          },
          {
            id: "dye red terracotta",
            label: "Dye Red Terracotta",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png",
                  "../items/vanilla/images/terracotta.png", "../items/vanilla/images/red_dye.png", "../items/vanilla/images/terracotta.png",
                  "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png"
                ],
                names: [
                  "Terracotta", "Terracotta", "Terracotta",
                  "Terracotta", "Red Dye", "Terracotta",
                  "Terracotta", "Terracotta", "Terracotta"
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/red_terracotta.png",
                outputName: "Red Terracotta (8)",
                outputLink: ""
              },
            ],
          },
          {
            id: "dye white terracotta",
            label: "Dye White Terracotta",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png",
                  "../items/vanilla/images/terracotta.png", "../items/vanilla/images/white_dye.png", "../items/vanilla/images/terracotta.png",
                  "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png"
                ],
                names: [
                  "Terracotta", "Terracotta", "Terracotta",
                  "Terracotta", "White Dye", "Terracotta",
                  "Terracotta", "Terracotta", "Terracotta"
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/white_terracotta.png",
                outputName: "White Terracotta (8)",
                outputLink: ""
              },
            ],
          },
          {
            id: "dye yellow terracotta",
            label: "Dye Yellow Terracotta",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png",
                  "../items/vanilla/images/terracotta.png", "../items/vanilla/images/yellow_dye.png", "../items/vanilla/images/terracotta.png",
                  "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png", "../items/vanilla/images/terracotta.png"
                ],
                names: [
                  "Terracotta", "Terracotta", "Terracotta",
                  "Terracotta", "Yellow Dye", "Terracotta",
                  "Terracotta", "Terracotta", "Terracotta"
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/yellow_terracotta.png",
                outputName: "Yellow Terracotta (8)",
                outputLink: ""
              },
            ],
          },
        ]
      },
      {
        id: "wool",
        label: "Wool",
        children: [
          {
            id: "black wool",
            label: "Black Wool",
            recipes: [
              {
                grid: [
                  "../items/mob_drops/images/beniguma_fur.png", "", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Beniguma Fur", "", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  PATH.list + "beniguma_fur","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/black_wool.png",
                outputName: "Black Wool",
                outputLink: ""
              },
              {
                grid: [
                  "../items/mob_drops/images/inbyo_fur.png", "", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Inbyo Fur", "", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  PATH.list + "inbyo_fur","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/black_wool.png",
                outputName: "Black Wool",
                outputLink: ""
              },
            ],
          },
          {
            id: "brown wool",
            label: "Brown Wool",
            recipes: [
              {
                grid: [
                  "../items/mob_drops/images/mantoyer_fur.png", "", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Man-toyer Fur", "", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  PATH.list + "man-toyer_fur","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/brown_wool.png",
                outputName: "Brown Wool",
                outputLink: ""
              },
            ],
          },
          {
            id: "red wool",
            label: "Red Wool",
            recipes: [
              {
                grid: [
                  "../items/mob_drops/images/chimokami_tail.png", "", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Chimokami Tail", "", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  PATH.list + "chimokami_tail","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/red_wool.png",
                outputName: "Red Wool",
                outputLink: ""
              },
            ],
          },
        ]
      },
      {
        id: "other blocks",
        label: "Other",
        children: [
          {
            id: "brewing stand",
            label: "Brewing Stand",
            recipes: [
              {
                grid: [
                  "", "", "",
                  "", "../items/mob_drops/images/rohana_tail.png", "",
                  "../items/mob_drops/images/hisoishi_shell.png", "../items/mob_drops/images/hisoishi_shell.png", "../items/mob_drops/images/hisoishi_shell.png"
                ],
                names: [
                  "", "", "",
                  "", "Rohana Tail", "",
                  "Hisoishi Shell", "Hisoishi Shell", "Hisoishi Shell"
                ],
                links: [
                  "","","",
                  "", PATH.list + "rohana_tail","",
                  PATH.list + "hisoishi_shell", PATH.list + "hisoishi_shell", PATH.list + "hisoishi_shell"
                ],
                output: "../items/vanilla/images/brewing_stand.png",
                outputName: "Brewing Stand",
                outputLink: ""
              },
              {
                grid: [
                  "", "", "",
                  "", "../items/mob_drops/images/rohana_tail.png", "",
                  "../items/mob_drops/images/hagamizukin_tooth.png", "../items/mob_drops/images/hagamizukin_tooth.png", "../items/mob_drops/images/hagamizukin_tooth.png"
                ],
                names: [
                  "", "", "",
                  "", "Rohana Tail", "",
                  "Hagamizukin Tooth", "Hagamizukin Tooth", "Hagamizukin Tooth"
                ],
                links: [
                  "","","",
                  "", PATH.list + "rohana_tail","",
                  PATH.list + "hagamizukin_tooth", PATH.list + "hagamizukin_tooth", PATH.list + "hagamizukin_tooth"
                ],
                output: "../items/vanilla/images/brewing_stand.png",
                outputName: "Brewing Stand",
                outputLink: ""
              },
            ],
          },
          {
            id: "budding amethysts",
            label: "Budding Amethyst",
            recipes: [
              {
                grid: [
                  "", "../items/mob_drops/images/hisoishi_claw.png", "",
                  "../items/mob_drops/images/hisoishi_claw.png", "../items/mob_drops/images/hisoishi_shell.png", "../items/mob_drops/images/hisoishi_claw.png",
                  "", "../items/mob_drops/images/madokajack_poop.png", ""
                ],
                names: [
                  "", "Hisoishi Claw", "",
                  "Hisoishi Claw", "Hisoishi Shell", "Hisoishi Claw",
                  "", "Madokajack Poop", ""
                ],
                links: [
                  "", PATH.list + "hisoishi_claw","",
                  PATH.list + "hisoishi_claw", PATH.list + "hisoishi_shell", PATH.list + "hisoishi_claw",
                  "", PATH.list + "madokajack_poop",""
                ],
                output: "../items/vanilla/images/budding_amethyst.png",
                outputName: "Budding Amethyst",
                outputLink: ""
              },
            ],
          },
          {
            id: "enchanting table",
            label: "Enchanting Table",
            recipes: [
              {
                grid: [
                  "", "../items/vanilla/images/book.png", "",
                  "../items/vanilla/images/diamond.png", "../items/mob_drops/images/makihige_shell.png", "../items/vanilla/images/diamond.png",
                  "../items/mob_drops/images/makihige_shell.png", "../items/mob_drops/images/makihige_shell.png", "../items/mob_drops/images/makihige_shell.png"
                ],
                names: [
                  "", "Book", "",
                  "Diamond", "Makihige Shell", "Diamond",
                  "Makihige Shell", "Makihige Shell", "Makihige Shell"
                ],
                links: [
                  "","","",
                  "", PATH.list + "makihige_shell","",
                  PATH.list + "makihige_shell", PATH.list + "makihige_shell", PATH.list + "makihige_shell"
                ],
                output: "../items/vanilla/images/enchanting_table.png",
                outputName: "Enchanting Table",
                outputLink: ""
              },
            ],
          },
          {
            id: "ender chest",
            label: "Ender Chest",
            recipes: [
              {
                grid: [
                  "", "../items/mob_drops/images/edusan_scale.png", "",
                  "../items/mob_drops/images/tachikatana_scale.png", "../items/mob_drops/images/corpse_weeper_eye.png", "../items/mob_drops/images/tachikatana_scale.png",
                  "", "../items/mob_drops/images/edusan_scale.png", ""
                ],
                names: [
                  "", "Edusan Scale", "",
                  "Tachikatana Scale", "Corpse Weeper Eye", "Tachikatana Scale",
                  "", "Edusan Scale", ""
                ],
                links: [
                  "", PATH.list + "edusan_scale","",
                  PATH.list + "tachikatana_scale", PATH.list + "corpse_weeper_eye", PATH.list + "tachikatana_scale",
                  "", PATH.list + "edusan_scale",""
                ],
                output: "../items/vanilla/images/ender_chest.png",
                outputName: "Ender Chest",
                outputLink: ""
              },
              {
                grid: [
                  "../items/mob_drops/images/daikonchu_carapace.png", "../items/mob_drops/images/himushi_core.png", "../items/mob_drops/images/daikonchu_carapace.png",
                  "../items/mob_drops/images/daikonchu_carapace.png", "../items/mob_drops/images/corpse_weeper_eye.png", "../items/mob_drops/images/daikonchu_carapace.png",
                  "../items/mob_drops/images/daikonchu_carapace.png", "../items/mob_drops/images/daikonchu_carapace.png", "../items/mob_drops/images/daikonchu_carapace.png"
                ],
                names: [
                  "Daikonchu Carapace", "Himushi Core", "Daikonchu Carapace",
                  "Daikonchu Carapace", "Corpse Weeper Eye", "Daikonchu Carapace",
                  "Daikonchu Carapace", "Daikonchu Carapace", "Daikonchu Carapace"
                ],
                links: [
                  PATH.list + "daikonchu_carapace", PATH.list + "himushi_core", PATH.list + "daikonchu_carapace",
                  PATH.list + "daikonchu_carapace", PATH.list + "corpse_weeper_eye", PATH.list + "daikonchu_carapace",
                  PATH.list + "daikonchu_carapace", PATH.list + "daikonchu_carapace", PATH.list + "daikonchu_carapace"
                ],
                output: "../items/vanilla/images/ender_chest.png",
                outputName: "Ender Chest",
                outputLink: ""
              },
            ],
          },
          {
            id: "netherrack",
            label: "Netherrack",
            blasts: [
              {
                slots: [
                  { image: "../items/vanilla/images/dirt.png", name: "Dirt", link: "", x: 74, y: 0 },
                  { image: "../items/vanilla/images/coal.png", name: "Coal", link: "", x: 74, y: 105 },
                  { image: "../items/vanilla/images/netherrack.png", name: "Netherrack", link: "", x: 244, y: 53 },
                ],
              },
            ],
          },
          {
            id: "red sand",
            label: "Red Sand",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/sand.png", "../items/vanilla/images/sand.png", "../items/vanilla/images/sand.png",
                  "../items/vanilla/images/sand.png", "../items/vanilla/images/red_dye.png", "../items/vanilla/images/sand.png",
                  "../items/vanilla/images/sand.png", "../items/vanilla/images/sand.png", "../items/vanilla/images/sand.png"
                ],
                names: [
                  "Sand", "Sand", "Sand",
                  "Sand", "Red Dye", "Sand",
                  "Sand", "Sand", "Sand"
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/red_sand.png",
                outputName: "Red Sand (8)",
                outputLink: ""
              },
            ],
          },
          {
            id: "block of resin",
            label: "Block of Resin",
            recipes: [
              {
                grid: [
                  "../items/mob_drops/images/yomotsubi_abdomen_cooked.png", "../items/mob_drops/images/yomotsubi_abdomen_cooked.png", "../items/mob_drops/images/yomotsubi_abdomen_cooked.png",
                  "../items/mob_drops/images/yomotsubi_abdomen_cooked.png", "../items/mob_drops/images/yomotsubi_abdomen_cooked.png", "../items/mob_drops/images/yomotsubi_abdomen_cooked.png",
                  "../items/mob_drops/images/yomotsubi_abdomen_cooked.png", "../items/mob_drops/images/yomotsubi_abdomen_cooked.png", "../items/mob_drops/images/yomotsubi_abdomen_cooked.png"
                ],
                names: [
                  "Cooked Yomotsubi Abdomen", "Cooked Yomotsubi Abdomen", "Cooked Yomotsubi Abdomen",
                  "Cooked Yomotsubi Abdomen", "Cooked Yomotsubi Abdomen", "Cooked Yomotsubi Abdomen",
                  "Cooked Yomotsubi Abdomen", "Cooked Yomotsubi Abdomen", "Cooked Yomotsubi Abdomen"
                ],
                links: [
                  PATH.list + "cooked_yomotsubi_abdomen", PATH.list + "cooked_yomotsubi_abdomen", PATH.list + "cooked_yomotsubi_abdomen",
                  PATH.list + "cooked_yomotsubi_abdomen", PATH.list + "cooked_yomotsubi_abdomen", PATH.list + "cooked_yomotsubi_abdomen",
                  PATH.list + "cooked_yomotsubi_abdomen", PATH.list + "cooked_yomotsubi_abdomen", PATH.list + "cooked_yomotsubi_abdomen"
                ],
                output: "../items/vanilla/images/block_of_resin.png",
                outputName: "Block of Resin (2)",
                outputLink: ""
              },
              {
                grid: [
                  "../items/mob_drops/images/yomotsubi_abdomen_raw.png", "../items/mob_drops/images/yomotsubi_abdomen_raw.png", "../items/mob_drops/images/yomotsubi_abdomen_raw.png",
                  "../items/mob_drops/images/yomotsubi_abdomen_raw.png", "../items/mob_drops/images/yomotsubi_abdomen_raw.png", "../items/mob_drops/images/yomotsubi_abdomen_raw.png",
                  "../items/mob_drops/images/yomotsubi_abdomen_raw.png", "../items/mob_drops/images/yomotsubi_abdomen_raw.png", "../items/mob_drops/images/yomotsubi_abdomen_raw.png"
                ],
                names: [
                  "Raw Yomotsubi Abdomen", "Raw Yomotsubi Abdomen", "Raw Yomotsubi Abdomen",
                  "Raw Yomotsubi Abdomen", "Raw Yomotsubi Abdomen", "Raw Yomotsubi Abdomen",
                  "Raw Yomotsubi Abdomen", "Raw Yomotsubi Abdomen", "Raw Yomotsubi Abdomen"
                ],
                links: [
                  PATH.list + "raw_yomotsubi_abdomen", PATH.list + "raw_yomotsubi_abdomen", PATH.list + "raw_yomotsubi_abdomen",
                  PATH.list + "raw_yomotsubi_abdomen", PATH.list + "raw_yomotsubi_abdomen", PATH.list + "raw_yomotsubi_abdomen",
                  PATH.list + "raw_yomotsubi_abdomen", PATH.list + "raw_yomotsubi_abdomen", PATH.list + "raw_yomotsubi_abdomen"
                ],
                output: "../items/vanilla/images/block_of_resin.png",
                outputName: "Block of Resin (2)",
                outputLink: ""
              },
            ],
          },
          {
            id: "rooted dirt",
            label: "Rooted Dirt",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/dirt.png", "../items/vanilla/images/dirt.png", "../items/vanilla/images/dirt.png",
                  "../items/vanilla/images/dirt.png", "../items/vanilla/images/hanging_roots.png", "../items/vanilla/images/dirt.png",
                  "../items/vanilla/images/dirt.png", "../items/vanilla/images/dirt.png", "../items/vanilla/images/dirt.png"
                ],
                names: [
                  "Dirt", "Dirt", "Dirt",
                  "Dirt", "Hanging Roots", "Dirt",
                  "Dirt", "Dirt", "Dirt"
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/rooted_dirt.png",
                outputName: "Rooted Dirt (8)",
                outputLink: ""
              },
              {
                grid: [
                  "../items/vanilla/images/dirt.png", "../items/vanilla/images/dirt.png", "../items/vanilla/images/dirt.png",
                  "../items/vanilla/images/dirt.png", "../items/mob_drops/images/spittleshrub_root.png", "../items/vanilla/images/dirt.png",
                  "../items/vanilla/images/dirt.png", "../items/vanilla/images/dirt.png", "../items/vanilla/images/dirt.png"
                ],
                names: [
                  "Dirt", "Dirt", "Dirt",
                  "Dirt", "Spittleshrub Root", "Dirt",
                  "Dirt", "Dirt", "Dirt"
                ],
                links: [
                  "","","",
                  "", PATH.list + "spittleshrub_root","",
                  "","",""
                ],
                output: "../items/vanilla/images/rooted_dirt.png",
                outputName: "Rooted Dirt (8)",
                outputLink: ""
              },
            ],
          },
          {
            id: "soul soil",
            label: "Soul Soil",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/soul_sand.png", "../items/vanilla/images/dirt.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Soul Sand", "Dirt", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/soul_soil.png",
                outputName: "Soul Soil",
                outputLink: ""
              },
            ],
          },
          {
            id: "suspicious gravel",
            label: "Suspicious Gravel",
            recipes: [
              {
                grid: [
                  "", "../items/vanilla/images/dirt.png", "",
                  "../items/vanilla/images/dirt.png", "../items/vanilla/images/decorated_pot.png", "../items/vanilla/images/dirt.png",
                  "", "../items/vanilla/images/dirt.png", ""
                ],
                names: [
                  "", "Dirt", "",
                  "Dirt", "Decorated Pot", "Dirt",
                  "", "Dirt", ""
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/suspicious_gravel.png",
                outputName: "Suspicious Gravel (4)",
                outputLink: ""
              },
            ],
          },
          {
            id: "suspicious sand",
            label: "Suspicious Sand",
            recipes: [
              {
                grid: [
                  "", "../items/vanilla/images/sand.png", "",
                  "../items/vanilla/images/sand.png", "../items/vanilla/images/decorated_pot.png", "../items/vanilla/images/sand.png",
                  "", "../items/vanilla/images/sand.png", ""
                ],
                names: [
                  "", "Sand", "",
                  "Sand", "Decorated Pot", "Sand",
                  "", "Sand", ""
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/suspicious_sand.png",
                outputName: "Suspicious Sand (4)",
                outputLink: ""
              },
            ],
          },
          {
            id: "tuff",
            label: "Tuff",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/bone_meal.png", "../items/vanilla/images/cobblestone.png", "",
                  "../items/vanilla/images/cobbled_deepslate.png", "../items/vanilla/images/raw_iron.png", "../items/vanilla/images/cobbled_deepslate.png",
                  "", "../items/vanilla/images/cobblestone.png", "../items/vanilla/images/bone_meal.png"
                ],
                names: [
                  "Bone Meal", "Cobblestone", "",
                  "Cobbled Deepslate", "Raw Iron", "Cobbled Deepslate",
                  "", "Cobblestone", "Bone Meal"
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/tuff.png",
                outputName: "Tuff (6)",
                outputLink: ""
              },
            ],
          },
        ],
      },
    ]
  },
  {
    id: "dyes",
    label: "Dyes",
    children: [
      {
        id: "black dye",
        label: "Black Dye",
        children: [
          {
            id: "black dye buh",
            label: "Black Dye",
            recipes: [
              {
                grid: [
                  "../items/mob_drops/images/makihige_ink_sac.png", "", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Makihige Ink Sac", "", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  PATH.list + "makihige_ink_sac","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/black_dye.png",
                outputName: "Black Dye",
                outputLink: ""
              },
              {
                grid: [
                  "../items/mob_drops/images/inbyo_fur.png", "", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Inbyo Fur", "", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  PATH.list + "inbyo_fur","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/black_dye.png",
                outputName: "Black Dye",
                outputLink: ""
              },
              {
                grid: [
                  "../items/vanilla/images/coal.png", "", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Coal", "", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/black_dye.png",
                outputName: "Black Dye",
                outputLink: ""
              },
              {
                grid: [
                  "../items/vanilla/images/charcoal.png", "", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Charcoal", "", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/black_dye.png",
                outputName: "Black Dye",
                outputLink: ""
              },
            ],
          },
        ]
      },
      {
        id: "green dye",
        label: "Green Dye",
        children: [
          {
            id: "green dye buh",
            label: "Green Dye",
            recipes: [
              {
                grid: [
                  "../items/mob_drops/images/splitjaw_gunk.png", "", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Splitjaw Gunk", "", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  PATH.list + "splitjaw_gunk","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/green_dye.png",
                outputName: "Green Dye",
                outputLink: ""
              },
            ],
          },
        ]
      },
      {
        id: "magenta dye",
        label: "Magenta Dye",
        children: [
          {
            id: "magenta dye buh",
            label: "Magenta Dye",
            recipes: [
              {
                grid: [
                  "../items/mob_drops/images/rohana_powder.png", "", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Rohana Powder", "", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  PATH.list + "rohana_powder","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/magenta_dye.png",
                outputName: "Magenta Dye",
                outputLink: ""
              },
            ],
          },
        ]
      },
      {
        id: "red dye",
        label: "Red Dye",
        children: [
          {
            id: "red dye buh",
            label: "Red Dye",
            recipes: [
              {
                grid: [
                  "../items/mob_drops/images/chimokami_tail.png", "", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Chimokami Tail", "", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  PATH.list + "chimokami_tail","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/red_dye.png",
                outputName: "Red Dye",
                outputLink: ""
              },
              {
                grid: [
                  "../items/mob_drops/images/stingerhead_flesh.png", "", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Stingerhead Flesh", "", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  PATH.list + "stingerhead_flesh","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/red_dye.png",
                outputName: "Red Dye",
                outputLink: ""
              },
              {
                grid: [
                  "../items/mob_drops/images/virinsipede_segments.png", "", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Virinsipede Segments", "", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  PATH.list + "virinsipede_segments","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/red_dye.png",
                outputName: "Red Dye",
                outputLink: ""
              },
            ],
          },
        ]
      },
      {
        id: "white dye",
        label: "White Dye",
        children: [
          {
            id: "white dye buh",
            label: "White Dye",
            recipes: [
              {
                grid: [
                  "../items/mob_drops/images/kazura_squid_ink_sac.png", "", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Kazura Squid Ink Sac", "", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  PATH.list + "kazura_squid_ink_sac","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/white_dye.png",
                outputName: "White Dye",
                outputLink: ""
              },
            ],
          },
        ]
      }
    ]
  },
  {
    id: "food",
    label: "Food",
    children: [
      {
        id: "cake",
        label: "Cake",
        children: [
          {
            id: "cake buh",
            label: "Cake",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/milk_bucket.png", "../items/vanilla/images/milk_bucket.png", "../items/vanilla/images/milk_bucket.png",
                  "../items/vanilla/images/sugar.png", "../items/vanilla/images/egg.png", "../items/vanilla/images/sugar.png",
                  "../items/vanilla/images/wheat.png", "../items/vanilla/images/wheat.png", "../items/vanilla/images/wheat.png"
                ],
                names: [
                  "Milk Bucket", "Milk Bucket", "Milk Bucket",
                  "Sugar", "Egg", "Sugar",
                  "Wheat", "Wheat", "Wheat"
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/cake.png",
                outputName: "Cake",
                outputLink: ""
              },
            ],
          },
        ]
      },
      {
        id: "knife fillet cooked",
        label: "Knife Fillet Cooked",
        children: [
          {
            id: "knife fillet cooked buh",
            label: "Knife Fillet Cooked",
            recipes: [
              {
                grid: [
                  "../items/custom_items/knife.png", "../items/mob_drops/images/ashimite_meat_cooked.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Knife", "Cooked Ashimite Meat", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  "", PATH.list + "ashimite_meat_cooked","",
                  "","","",
                  "","",""
                ],
                output: "../items/food/cut_meat_cooked.png",
                outputName: "Cooked Cut Meat",
                outputLink: ""
              },
              {
                grid: [
                  "../items/custom_items/knife.png", "../items/mob_drops/images/corpse_weeper_meat_cooked.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Knife", "Cooked Corpse Weeper Meat", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  "", PATH.list + "cooked_corpse_weeper_meat","",
                  "","","",
                  "","",""
                ],
                output: "../items/food/cut_meat_cooked.png",
                outputName: "Cooked Cut Meat",
                outputLink: ""
              },
              {
                grid: [
                  "../items/custom_items/knife.png", "../items/mob_drops/images/dosetori_meat_cooked.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Knife", "Cooked Dosetori Meat", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  "", PATH.list + "cooked_dosetori_meat","",
                  "","","",
                  "","",""
                ],
                output: "../items/food/cut_meat_cooked.png",
                outputName: "Cooked Cut Meat",
                outputLink: ""
              },
              {
                grid: [
                  "../items/custom_items/knife.png", "../items/mob_drops/images/fuwagi_meat_cooked.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Knife", "Cooked Fuwagi Meat", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  "", PATH.list + "cooked_fuwagi_meat","",
                  "","","",
                  "","",""
                ],
                output: "../items/food/cut_meat_cooked.png",
                outputName: "Cooked Cut Meat",
                outputLink: ""
              },
              {
                grid: [
                  "../items/custom_items/knife.png", "../items/mob_drops/images/inbyo_meat_cooked.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Knife", "Cooked Inbyo Meat", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  "", PATH.list + "cooked_inbyo_meat","",
                  "","","",
                  "","",""
                ],
                output: "../items/food/cut_meat_cooked.png",
                outputName: "Cooked Cut Meat",
                outputLink: ""
              },
              {
                grid: [
                  "../items/custom_items/knife.png", "../items/mob_drops/images/neritantan_meat_cooked.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Knife", "Cooked Neritantan Meat", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  "", PATH.list + "cooked_neritantan_meat","",
                  "","","",
                  "","",""
                ],
                output: "../items/food/cut_meat_cooked.png",
                outputName: "Cooked Cut Meat",
                outputLink: ""
              },
              {
                grid: [
                  "../items/custom_items/knife.png", "../items/mob_drops/images/okibo_meat_cooked.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Knife", "Cooked Okibo Meat", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  "", PATH.list + "cooked_okibo_meat","",
                  "","","",
                  "","",""
                ],
                output: "../items/food/cut_meat_cooked.png",
                outputName: "Cooked Cut Meat",
                outputLink: ""
              },
              {
                grid: [
                  "../items/custom_items/knife.png", "../items/mob_drops/images/ottobas_meat_cooked.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Knife", "Cooked Ottobas Meat", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  "", PATH.list + "cooked_ottobas_meat","",
                  "","","",
                  "","",""
                ],
                output: "../items/food/cut_meat_cooked.png",
                outputName: "Cooked Cut Meat",
                outputLink: ""
              },
              {
                grid: [
                  "../items/custom_items/knife.png", "../items/mob_drops/images/shroombear_meat_cooked.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Knife", "Cooked Shroombear Meat", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  "", PATH.list + "cooked_shroombear_meat","",
                  "","","",
                  "","",""
                ],
                output: "../items/food/cut_meat_cooked.png",
                outputName: "Cooked Cut Meat",
                outputLink: ""
              },
              {
                grid: [
                  "../items/custom_items/knife.png", "../items/mob_drops/images/uibuta_meat_cooked.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Knife", "Cooked Uibuta Meat", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  "", PATH.list + "cooked_uibuta_meat","",
                  "","","",
                  "","",""
                ],
                output: "../items/food/cut_meat_cooked.png",
                outputName: "Cooked Cut Meat",
                outputLink: ""
              },
              {
                grid: [
                  "../items/custom_items/knife.png", "../items/mob_drops/images/hammerbeak_wing_cooked.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Knife", "Cooked Hammerbeak Wing", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  "", PATH.list + "cooked_hammerbeak_wing","",
                  "","","",
                  "","",""
                ],
                output: "../items/food/cut_meat_cooked.png",
                outputName: "Cooked Cut Meat",
                outputLink: ""
              },
              {
                grid: [
                  "../items/custom_items/knife.png", "../items/mob_drops/images/onitsuchi_wing_cooked.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Knife", "Cooked Onitsuchi Wing", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  "", PATH.list + "cooked_onitsuchi_wing","",
                  "","","",
                  "","",""
                ],
                output: "../items/food/cut_meat_cooked.png",
                outputName: "Cooked Cut Meat",
                outputLink: ""
              },
              {
                grid: [
                  "../items/custom_items/knife.png", "../items/mob_drops/images/cyatoria_drumstick_cooked.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Knife", "Cooked Cyatoria Drumstick", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  "", PATH.list + "cooked_cyatoria_drumstick","",
                  "","","",
                  "","",""
                ],
                output: "../items/food/cut_meat_cooked.png",
                outputName: "Cooked Cut Meat",
                outputLink: ""
              },
            ],
          },
        ]
      },
      {
        id: "knife fillet raw",
        label: "Knife Fillet Raw",
        children: [
          {
            id: "knife fillet raw buh",
            label: "Knife Fillet Raw",
            recipes: [
              {
                grid: [
                  "../items/custom_items/knife.png", "../items/mob_drops/images/ashimite_meat_raw.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Knife", "Raw Ashimite Meat", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  "", PATH.list + "raw_ashimite_meat","",
                  "","","",
                  "","",""
                ],
                output: "../items/food/cut_meat_raw.png",
                outputName: "Raw Cut Meat",
                outputLink: ""
              },
              {
                grid: [
                  "../items/custom_items/knife.png", "../items/mob_drops/images/corpse_weeper_meat_raw.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Knife", "Raw Corpse Weeper Meat", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  "", PATH.list + "raw_corpse_weeper_meat","",
                  "","","",
                  "","",""
                ],
                output: "../items/food/cut_meat_raw.png",
                outputName: "Raw Cut Meat",
                outputLink: ""
              },
              {
                grid: [
                  "../items/custom_items/knife.png", "../items/mob_drops/images/dosetori_meat_raw.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Knife", "Raw Dosetori Meat", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  "", PATH.list + "raw_dosetori_meat","",
                  "","","",
                  "","",""
                ],
                output: "../items/food/cut_meat_raw.png",
                outputName: "Raw Cut Meat",
                outputLink: ""
              },
              {
                grid: [
                  "../items/custom_items/knife.png", "../items/mob_drops/images/fuwagi_meat_raw.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Knife", "Raw Fuwagi Meat", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  "", PATH.list + "raw_fuwagi_meat","",
                  "","","",
                  "","",""
                ],
                output: "../items/food/cut_meat_raw.png",
                outputName: "Raw Cut Meat",
                outputLink: ""
              },
              {
                grid: [
                  "../items/custom_items/knife.png", "../items/mob_drops/images/inbyo_meat_raw.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Knife", "Raw Inbyo Meat", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  "", PATH.list + "raw_inbyo_meat","",
                  "","","",
                  "","",""
                ],
                output: "../items/food/cut_meat_raw.png",
                outputName: "Raw Cut Meat",
                outputLink: ""
              },
              {
                grid: [
                  "../items/custom_items/knife.png", "../items/mob_drops/images/neritantan_meat_raw.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Knife", "Raw Neritantan Meat", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  "", PATH.list + "raw_neritantan_meat","",
                  "","","",
                  "","",""
                ],
                output: "../items/food/cut_meat_raw.png",
                outputName: "Raw Cut Meat",
                outputLink: ""
              },
              {
                grid: [
                  "../items/custom_items/knife.png", "../items/mob_drops/images/okibo_meat_raw.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Knife", "Raw Okibo Meat", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  "", PATH.list + "raw_okibo_meat","",
                  "","","",
                  "","",""
                ],
                output: "../items/food/cut_meat_raw.png",
                outputName: "Raw Cut Meat",
                outputLink: ""
              },
              {
                grid: [
                  "../items/custom_items/knife.png", "../items/mob_drops/images/ottobas_meat_raw.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Knife", "Raw Ottobas Meat", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  "", PATH.list + "raw_ottobas_meat","",
                  "","","",
                  "","",""
                ],
                output: "../items/food/cut_meat_raw.png",
                outputName: "Raw Cut Meat",
                outputLink: ""
              },
              {
                grid: [
                  "../items/custom_items/knife.png", "../items/mob_drops/images/shroombear_meat_raw.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Knife", "Raw Shroombear Meat", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  "", PATH.list + "raw_shroombear_meat","",
                  "","","",
                  "","",""
                ],
                output: "../items/food/cut_meat_raw.png",
                outputName: "Raw Cut Meat",
                outputLink: ""
              },
              {
                grid: [
                  "../items/custom_items/knife.png", "../items/mob_drops/images/uibuta_meat_raw.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Knife", "Raw Uibuta Meat", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  "", PATH.list + "raw_uibuta_meat","",
                  "","","",
                  "","",""
                ],
                output: "../items/food/cut_meat_raw.png",
                outputName: "Raw Cut Meat",
                outputLink: ""
              },
              {
                grid: [
                  "../items/custom_items/knife.png", "../items/mob_drops/images/hammerbeak_wing_raw.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Knife", "Raw Hammerbeak Wing", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  "", PATH.list + "raw_hammerbeak_wing","",
                  "","","",
                  "","",""
                ],
                output: "../items/food/cut_meat_raw.png",
                outputName: "Raw Cut Meat",
                outputLink: ""
              },
              {
                grid: [
                  "../items/custom_items/knife.png", "../items/mob_drops/images/onitsuchi_wing_raw.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Knife", "Raw Onitsuchi Wing", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  "", PATH.list + "raw_onitsuchi_wing","",
                  "","","",
                  "","",""
                ],
                output: "../items/food/cut_meat_raw.png",
                outputName: "Raw Cut Meat",
                outputLink: ""
              },
              {
                grid: [
                  "../items/custom_items/knife.png", "../items/mob_drops/images/cyatoria_drumstick_raw.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Knife", "Raw Cyatoria Drumstick", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  "", PATH.list + "raw_cyatoria_drumstick","",
                  "","","",
                  "","",""
                ],
                output: "../items/food/cut_meat_raw.png",
                outputName: "Raw Cut Meat",
                outputLink: ""
              },
            ],
          },
        ]
      }
    ]
  },
  {
    id: "plants",
    label: "Plants",
    children: [
      {
        id: "plants buh",
        label: "Plants",
        children: [
          {
            id: "beetroot seeds",
            label: "Beetroot Seeds",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/beetroot.png", "", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Beetroot", "", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/beetroot_seeds.png",
                outputName: "Beetroot Seeds",
                outputLink: ""
              },
            ],
          },
          {
            id: "big dripleaf",
            label: "Big Dripleaf",
            recipes: [
              {
                grid: [
                  "../items/mob_drops/images/plant_matter.png", "../items/mob_drops/images/plant_matter.png", "../items/mob_drops/images/plant_matter.png",
                  "../items/mob_drops/images/plant_matter.png", "", "",
                  "../items/mob_drops/images/spittleshrub_root.png", "", ""
                ],
                names: [
                  "Plant Matter", "Plant Matter", "Plant Matter",
                  "Plant Matter", "", "",
                  "Spittleshrub Root", "", ""
                ],
                links: [
                  PATH.list + "plant_matter", PATH.list + "plant_matter", PATH.list + "plant_matter",
                  PATH.list + "plant_matter","","",
                  PATH.list + "spittleshrub_root","",""
                ],
                output: "../items/vanilla/images/big_dripleaf.png",
                outputName: "Big Dripleaf (8)",
                outputLink: ""
              },
            ],
          },
          {
            id: "brown mushroom",
            label: "Brown Mushroom",
            recipes: [
              {
                grid: [
                  "../items/mob_drops/images/plant_matter.png", "../items/vanilla/images/brown_dye.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Plant Matter", "Brown Dye", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  PATH.list + "plant_matter","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/brown_mushroom.png",
                outputName: "Brown Mushroom (2)",
                outputLink: ""
              },
            ],
          },
          {
            id: "bush",
            label: "Bush",
            recipes: [
              {
                grid: [
                  "../items/mob_drops/images/plant_matter.png", "../items/mob_drops/images/madokajack_poop.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Plant Matter", "Madokajack Poop", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  PATH.list + "plant_matter", PATH.list + "madokajack_poop","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/bush.png",
                outputName: "Bush (2)",
                outputLink: ""
              },
            ],
          },
          {
            id: "crimson fungus",
            label: "Crimson Fungus",
            recipes: [
              {
                grid: [
                  "../items/mob_drops/images/parasitic_watershrooms.png", "../items/mob_drops/images/yomotsubi_abdomen_cooked.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Parasitic Watershrooms", "Cooked Yomotsubi Abdomen", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  PATH.list + "parasitic_watershrooms", PATH.list + "cooked_yomotsubi_abdomen","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/crimson_fungus.png",
                outputName: "Crimson Fungus",
                outputLink: ""
              },
              {
                grid: [
                  "../items/mob_drops/images/parasitic_watershrooms.png", "../items/mob_drops/images/yomotsubi_abdomen_raw.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Parasitic Watershrooms", "Raw Yomotsubi Abdomen", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  PATH.list + "parasitic_watershrooms", PATH.list + "raw_yomotsubi_abdomen","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/crimson_fungus.png",
                outputName: "Crimson Fungus",
                outputLink: ""
              },
            ],
          },
          {
            id: "dead bush",
            label: "Dead Bush",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/sand.png", "", "../items/vanilla/images/sand.png",
                  "../items/vanilla/images/sand.png", "../items/mob_drops/images/plant_matter.png", "../items/vanilla/images/sand.png",
                  "", "../items/vanilla/images/sand.png", ""
                ],
                names: [
                  "Sand", "", "Sand",
                  "Sand", "Plant Matter", "Sand",
                  "", "Sand", ""
                ],
                links: [
                  "","","",
                  "", PATH.list + "plant_matter","",
                  "","",""
                ],
                output: "../items/vanilla/images/dead_bush.png",
                outputName: "Dead Bush (6)",
                outputLink: ""
              },
            ],
          },
          {
            id: "firefly bush",
            label: "Firefly Bush",
            recipes: [
              {
                grid: [
                  "", "../items/mob_drops/images/sporemanta_powder.png", "",
                  "../items/mob_drops/images/sporemanta_powder.png", "../items/mob_drops/images/plant_matter.png", "../items/mob_drops/images/sporemanta_powder.png",
                  "../items/mob_drops/images/plant_matter.png", "../items/mob_drops/images/spittleshrub_root.png", "../items/mob_drops/images/plant_matter.png"
                ],
                names: [
                  "", "Sporemanta Powder", "",
                  "Sporemanta Powder", "Plant Matter", "Sporemanta Powder",
                  "Plant Matter", "Spittleshrub Root", "Plant Matter"
                ],
                links: [
                  "", PATH.list + "sporemanta_powder","",
                  PATH.list + "sporemanta_powder", PATH.list + "plant_matter", PATH.list + "sporemanta_powder",
                  PATH.list + "plant_matter", PATH.list + "spittleshrub_root", PATH.list + "plant_matter"
                ],
                output: "../items/vanilla/images/firefly_bush.png",
                outputName: "Firefly Bush (3)",
                outputLink: ""
              },
            ],
          },
          {
            id: "glow lichen",
            label: "Glow Lichen",
            recipes: [
              {
                grid: [
                  "../items/mob_drops/images/kakatsumuri_glowing_tip.png", "../items/vanilla/images/vine.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Kakatsumuri Glowing Tip", "Vine", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  PATH.list + "kakatsumuri_glowing_tip","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/glow_lichen.png",
                outputName: "Glow Lichen (2)",
                outputLink: ""
              },
            ],
          },
          {
            id: "melon",
            label: "Melon",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/wheat_seeds.png", "../items/vanilla/images/wheat_seeds.png", "../items/vanilla/images/wheat_seeds.png",
                  "../items/vanilla/images/wheat_seeds.png", "../items/mob_drops/images/plant_matter.png", "../items/vanilla/images/wheat_seeds.png",
                  "../items/vanilla/images/wheat_seeds.png", "../items/vanilla/images/wheat_seeds.png", "../items/vanilla/images/wheat_seeds.png"
                ],
                names: [
                  "Wheat Seeds", "Wheat Seeds", "Wheat Seeds",
                  "Wheat Seeds", "Plant Matter", "Wheat Seeds",
                  "Wheat Seeds", "Wheat Seeds", "Wheat Seeds"
                ],
                links: [
                  "","","",
                  "", PATH.list + "plant_matter","",
                  "","",""
                ],
                output: "../items/vanilla/images/melon.png",
                outputName: "Melon",
                outputLink: ""
              },
            ],
          },
          {
            id: "open eyeblossom",
            label: "Open Eyeblossom",
            recipes: [
              {
                grid: [
                  "", "../items/mob_drops/images/stingerhead_eye.png", "",
                  "../items/mob_drops/images/stingerhead_eye.png", "../items/mob_drops/images/plant_matter.png", "../items/mob_drops/images/stingerhead_eye.png",
                  "", "../items/mob_drops/images/spittleshrub_root.png", ""
                ],
                names: [
                  "", "Stingerhead Eye", "",
                  "Stingerhead Eye", "Plant Matter", "Stingerhead Eye",
                  "", "Spittleshrub Root", ""
                ],
                links: [
                  "", PATH.list + "stingerhead_eye","",
                  PATH.list + "stingerhead_eye", PATH.list + "plant_matter", PATH.list + "stingerhead_eye",
                  "", PATH.list + "spittleshrub_root",""
                ],
                output: "../items/vanilla/images/open_eyeblossom.png",
                outputName: "Open Eyeblossom (2)",
                outputLink: ""
              },
            ],
          },
          {
            id: "pale oak sapling",
            label: "Pale Oak Sapling",
            recipes: [
              {
                grid: [
                  "../items/mob_drops/images/octoliar_tentacle.png", "../items/mob_drops/images/octoliar_tentacle.png", "../items/mob_drops/images/octoliar_tentacle.png",
                  "../items/mob_drops/images/octoliar_tentacle.png", "../items/mob_drops/images/plant_matter.png", "../items/mob_drops/images/octoliar_tentacle.png",
                  "../items/mob_drops/images/octoliar_tentacle.png", "../items/mob_drops/images/octoliar_tentacle.png", "../items/mob_drops/images/octoliar_tentacle.png"
                ],
                names: [
                  "Octoliar Tentacle", "Octoliar Tentacle", "Octoliar Tentacle",
                  "Octoliar Tentacle", "Plant Matter", "Octoliar Tentacle",
                  "Octoliar Tentacle", "Octoliar Tentacle", "Octoliar Tentacle"
                ],
                links: [
                  PATH.list + "octoliar_tentacle", PATH.list + "octoliar_tentacle", PATH.list + "octoliar_tentacle",
                  PATH.list + "octoliar_tentacle", PATH.list + "plant_matter", PATH.list + "octoliar_tentacle",
                  PATH.list + "octoliar_tentacle", PATH.list + "octoliar_tentacle", PATH.list + "octoliar_tentacle"
                ],
                output: "../items/vanilla/images/pale_oak_sapling.png",
                outputName: "Pale Oak Sapling",
                outputLink: ""
              },
            ],
          },
          {
            id: "pitcher plant",
            label: "Pitcher Plant",
            recipes: [
              {
                grid: [
                  "", "../items/mob_drops/images/tachikatana_claw.png", "",
                  "", "../items/mob_drops/images/plant_matter.png", "",
                  "", "../items/mob_drops/images/spittleshrub_root.png", ""
                ],
                names: [
                  "", "Tachikatana Claw", "",
                  "", "Plant Matter", "",
                  "", "Spittleshrub Root", ""
                ],
                links: [
                  "", PATH.list + "tachikatana_claw","",
                  "", PATH.list + "plant_matter","",
                  "", PATH.list + "spittleshrub_root",""
                ],
                output: "../items/vanilla/images/pitcher_plant.png",
                outputName: "Pitcher Plant",
                outputLink: ""
              },
            ],
          },
          {
            id: "red mushroom",
            label: "Red Mushroom",
            recipes: [
              {
                grid: [
                  "../items/mob_drops/images/plant_matter.png", "../items/vanilla/images/red_dye.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Plant Matter", "Red Dye", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  PATH.list + "plant_matter","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/red_mushroom.png",
                outputName: "Red Mushroom (2)",
                outputLink: ""
              },
            ],
          },
          {
            id: "small dripleaf",
            label: "Small Dripleaf",
            recipes: [
              {
                grid: [
                  "", "", "",
                  "../items/mob_drops/images/plant_matter.png", "../items/mob_drops/images/plant_matter.png", "../items/mob_drops/images/plant_matter.png",
                  "../items/mob_drops/images/spittleshrub_root.png", "", ""
                ],
                names: [
                  "", "", "",
                  "Plant Matter", "Plant Matter", "Plant Matter",
                  "Spittleshrub Root", "", ""
                ],
                links: [
                  "","","",
                  PATH.list + "plant_matter", PATH.list + "plant_matter", PATH.list + "plant_matter",
                  PATH.list + "spittleshrub_root","",""
                ],
                output: "../items/vanilla/images/small_dripleaf.png",
                outputName: "Small Dripleaf (8)",
                outputLink: ""
              },
            ],
          },
          {
            id: "sunflower",
            label: "Sunflower",
            recipes: [
              {
                grid: [
                  "", "../items/mob_drops/images/swarmshocker_charged_powder.png", "",
                  "", "../items/mob_drops/images/plant_matter.png", "",
                  "", "../items/mob_drops/images/plant_matter.png", ""
                ],
                names: [
                  "", "Swarmshocker Charged Powder", "",
                  "", "Plant Matter", "",
                  "", "Plant Matter", ""
                ],
                links: [
                  "", PATH.list + "swarmshocker_charged_powder","",
                  "", PATH.list + "plant_matter","",
                  "", PATH.list + "plant_matter",""
                ],
                output: "../items/vanilla/images/sunflower.png",
                outputName: "Sunflower (2)",
                outputLink: ""
              },
            ],
          },
          {
            id: "tall dry grass",
            label: "Tall Dry Grass",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/short_grass.png", "../items/vanilla/images/short_grass.png", "../items/vanilla/images/short_grass.png",
                  "../items/vanilla/images/short_grass.png", "../items/mob_drops/images/kuongatari_juice.png", "../items/vanilla/images/short_grass.png",
                  "../items/vanilla/images/short_grass.png", "../items/vanilla/images/short_grass.png", "../items/vanilla/images/short_grass.png"
                ],
                names: [
                  "Short Grass", "Short Grass", "Short Grass",
                  "Short Grass", "Kuongatari Juice", "Short Grass",
                  "Short Grass", "Short Grass", "Short Grass"
                ],
                links: [
                  "","","",
                  "", PATH.list + "kuongatari_juice","",
                  "","",""
                ],
                output: "../items/vanilla/images/tall_dry_grass.png",
                outputName: "Tall Dry Grass (8)",
                outputLink: ""
              },
            ],
          },
          {
            id: "vine",
            label: "Vine",
            recipes: [
              {
                grid: [
                  "../items/mob_drops/images/plant_matter.png", "", "../items/mob_drops/images/plant_matter.png",
                  "../items/mob_drops/images/plant_matter.png", "../items/mob_drops/images/spittleshrub_root.png", "../items/mob_drops/images/plant_matter.png",
                  "../items/mob_drops/images/plant_matter.png", "", "../items/mob_drops/images/plant_matter.png"
                ],
                names: [
                  "Plant Matter", "", "Plant Matter",
                  "Plant Matter", "Spittleshrub Root", "Plant Matter",
                  "Plant Matter", "", "Plant Matter"
                ],
                links: [
                  PATH.list + "plant_matter","", PATH.list + "plant_matter",
                  PATH.list + "plant_matter", PATH.list + "spittleshrub_root", PATH.list + "plant_matter",
                  PATH.list + "plant_matter","", PATH.list + "plant_matter"
                ],
                output: "../items/vanilla/images/vine.png",
                outputName: "Vine (21)",
                outputLink: ""
              },
            ],
          },
          {
            id: "wheat seeds",
            label: "Wheat Seeds",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/wheat.png", "", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Wheat", "", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/wheat_seeds.png",
                outputName: "Wheat Seeds",
                outputLink: ""
              },
            ],
          },
        ]
      }
    ]
  },
  {
    id: "tools",
    label: "Tools",
    children: [
      {
        id: "backpack",
        label: "Backpack",
        children: [
          {
            id: "backpack buh",
            label: "Backpack",
            recipes: [
              {
                grid: [
                  "../items/mob_drops/images/makihige_tentacle.png", "../items/mob_drops/images/titanjaw_scale.png", "../items/mob_drops/images/makihige_tentacle.png",
                  "../items/mob_drops/images/titanjaw_scale.png", "../items/mob_drops/images/orb_piercer_face_fragments.png", "../items/mob_drops/images/titanjaw_scale.png",
                  "../items/mob_drops/images/titanjaw_scale.png", "../items/mob_drops/images/titanjaw_scale.png", "../items/mob_drops/images/titanjaw_scale.png"
                ],
                names: [
                  "Makihige Tentacle", "Titanjaw Scale", "Makihige Tentacle",
                  "Titanjaw Scale", "Orb Piercer Face Fragments", "Titanjaw Scale",
                  "Titanjaw Scale", "Titanjaw Scale", "Titanjaw Scale"
                ],
                links: [
                  PATH.list + "makihige_tentacle", PATH.list + "titanjaw_scale", PATH.list + "makihige_tentacle",
                  PATH.list + "titanjaw_scale", PATH.list + "orb_piercer_face_fragments", PATH.list + "titanjaw_scale",
                  PATH.list + "titanjaw_scale", PATH.list + "titanjaw_scale", PATH.list + "titanjaw_scale"
                ],
                output: "../items/custom_items/gray_backpack.png",
                outputName: "Gray Backpack",
                outputLink: ""
              },
            ],
          },
        ]
      },
      {
        id: "charcoal",
        label: "Charcoal",
        children: [
          {
            id: "charcoal sand axe",
            label: "Charcoal Sand Axe",
            recipes: [
              {
                grid: [
                  "../items/custom_items/charcoal_sand_ingot.png", "../items/custom_items/charcoal_sand_ingot.png", "",
                  "../items/custom_items/charcoal_sand_ingot.png", "../items/vanilla/images/stick.png", "",
                  "", "../items/vanilla/images/stick.png", ""
                ],
                names: [
                  "Charcoal Sand Ingot", "Charcoal Sand Ingot", "",
                  "Charcoal Sand Ingot", "Stick", "",
                  "", "Stick", ""
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/custom_items/charcoal_sand_axe.png",
                outputName: "Charcoal Sand Axe",
                outputLink: ""
              },
              {
                grid: [
                  "", "../items/custom_items/charcoal_sand_ingot.png", "../items/custom_items/charcoal_sand_ingot.png",
                  "", "../items/custom_items/charcoal_sand_ingot.png", "../items/vanilla/images/stick.png",
                  "", "", "../items/vanilla/images/stick.png"
                ],
                names: [
                  "", "Charcoal Sand Ingot", "Charcoal Sand Ingot",
                  "", "Charcoal Sand Ingot", "Stick",
                  "", "", "Stick"
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/custom_items/charcoal_sand_axe.png",
                outputName: "Charcoal Sand Axe",
                outputLink: ""
              },
              {
                grid: [
                  "", "../items/custom_items/charcoal_sand_ingot.png", "../items/custom_items/charcoal_sand_ingot.png",
                  "", "../items/vanilla/images/stick.png", "../items/custom_items/charcoal_sand_ingot.png",
                  "", "../items/vanilla/images/stick.png", ""
                ],
                names: [
                  "", "Charcoal Sand Ingot", "Charcoal Sand Ingot",
                  "", "Stick", "Charcoal Sand Ingot",
                  "", "Stick", ""
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/custom_items/charcoal_sand_axe.png",
                outputName: "Charcoal Sand Axe",
                outputLink: ""
              },
              {
                grid: [
                  "../items/custom_items/charcoal_sand_ingot.png", "../items/custom_items/charcoal_sand_ingot.png", "",
                  "../items/vanilla/images/stick.png", "../items/custom_items/charcoal_sand_ingot.png", "",
                  "../items/vanilla/images/stick.png", "", ""
                ],
                names: [
                  "Charcoal Sand Ingot", "Charcoal Sand Ingot", "",
                  "Stick", "Charcoal Sand Ingot", "",
                  "Stick", "", ""
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/custom_items/charcoal_sand_axe.png",
                outputName: "Charcoal Sand Axe",
                outputLink: ""
              },
            ],
          },
          {
            id: "charcoal sand dagger",
            label: "Charcoal Sand Dagger",
            recipes: [
              {
                grid: [
                  "../items/custom_items/charcoal_sand_ingot.png", "", "",
                  "../items/custom_items/charcoal_sand_ingot.png", "", "",
                  "../items/vanilla/images/stick.png", "", ""
                ],
                names: [
                  "Charcoal Sand Ingot", "", "",
                  "Charcoal Sand Ingot", "", "",
                  "Stick", "", ""
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/custom_items/charcoal_sand_dagger.png",
                outputName: "Charcoal Sand Dagger",
                outputLink: ""
              },
              {
                grid: [
                  "", "../items/custom_items/charcoal_sand_ingot.png", "",
                  "", "../items/custom_items/charcoal_sand_ingot.png", "",
                  "", "../items/vanilla/images/stick.png", ""
                ],
                names: [
                  "", "Charcoal Sand Ingot", "",
                  "", "Charcoal Sand Ingot", "",
                  "", "Stick", ""
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/custom_items/charcoal_sand_dagger.png",
                outputName: "Charcoal Sand Dagger",
                outputLink: ""
              },
              {
                grid: [
                  "", "", "../items/custom_items/charcoal_sand_ingot.png",
                  "", "", "../items/custom_items/charcoal_sand_ingot.png",
                  "", "", "../items/vanilla/images/stick.png"
                ],
                names: [
                  "", "", "Charcoal Sand Ingot",
                  "", "", "Charcoal Sand Ingot",
                  "", "", "Stick"
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/custom_items/charcoal_sand_dagger.png",
                outputName: "Charcoal Sand Dagger",
                outputLink: ""
              },
            ],
          },
          {
            id: "charcoal sand hoe",
            label: "Charcoal Sand Hoe",
            recipes: [
              {
                grid: [
                  "../items/custom_items/charcoal_sand_ingot.png", "../items/custom_items/charcoal_sand_ingot.png", "",
                  "", "../items/vanilla/images/stick.png", "",
                  "", "../items/vanilla/images/stick.png", ""
                ],
                names: [
                  "Charcoal Sand Ingot", "Charcoal Sand Ingot", "",
                  "", "Stick", "",
                  "", "Stick", ""
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/custom_items/charcoal_sand_hoe.png",
                outputName: "Charcoal Sand Hoe",
                outputLink: ""
              },
              {
                grid: [
                  "", "../items/custom_items/charcoal_sand_ingot.png", "../items/custom_items/charcoal_sand_ingot.png",
                  "", "", "../items/vanilla/images/stick.png",
                  "", "", "../items/vanilla/images/stick.png"
                ],
                names: [
                  "", "Charcoal Sand Ingot", "Charcoal Sand Ingot",
                  "", "", "Stick",
                  "", "", "Stick"
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/custom_items/charcoal_sand_hoe.png",
                outputName: "Charcoal Sand Hoe",
                outputLink: ""
              },
              {
                grid: [
                  "", "../items/custom_items/charcoal_sand_ingot.png", "../items/custom_items/charcoal_sand_ingot.png",
                  "", "../items/vanilla/images/stick.png", "",
                  "", "../items/vanilla/images/stick.png", ""
                ],
                names: [
                  "", "Charcoal Sand Ingot", "Charcoal Sand Ingot",
                  "", "Stick", "",
                  "", "Stick", ""
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/custom_items/charcoal_sand_hoe.png",
                outputName: "Charcoal Sand Hoe",
                outputLink: ""
              },
              {
                grid: [
                  "../items/custom_items/charcoal_sand_ingot.png", "../items/custom_items/charcoal_sand_ingot.png", "",
                  "../items/vanilla/images/stick.png", "", "",
                  "../items/vanilla/images/stick.png", "", ""
                ],
                names: [
                  "Charcoal Sand Ingot", "Charcoal Sand Ingot", "",
                  "Stick", "", "",
                  "Stick", "", ""
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/custom_items/charcoal_sand_hoe.png",
                outputName: "Charcoal Sand Hoe",
                outputLink: ""
              },
            ],
          },
          {
            id: "charcoal sand pickaxe",
            label: "Charcoal Sand Pickaxe",
            recipes: [
              {
                grid: [
                  "../items/custom_items/charcoal_sand_ingot.png", "../items/custom_items/charcoal_sand_ingot.png", "../items/custom_items/charcoal_sand_ingot.png",
                  "", "../items/vanilla/images/stick.png", "",
                  "", "../items/vanilla/images/stick.png", ""
                ],
                names: [
                  "Charcoal Sand Ingot", "Charcoal Sand Ingot", "Charcoal Sand Ingot",
                  "", "Stick", "",
                  "", "Stick", ""
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/custom_items/charcoal_sand_pickaxe.png",
                outputName: "Charcoal Sand Pickaxe",
                outputLink: ""
              },
            ],
          },
          {
            id: "charcoal sand shovel",
            label: "Charcoal Sand Shovel",
            recipes: [
              {
                grid: [
                  "../items/custom_items/charcoal_sand_ingot.png", "", "",
                  "../items/vanilla/images/stick.png", "", "",
                  "../items/vanilla/images/stick.png", "", ""
                ],
                names: [
                  "Charcoal Sand Ingot", "", "",
                  "Stick", "", "",
                  "Stick", "", ""
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/custom_items/charcoal_sand_shovel.png",
                outputName: "Charcoal Sand Shovel",
                outputLink: ""
              },
              {
                grid: [
                  "", "../items/custom_items/charcoal_sand_ingot.png", "",
                  "", "../items/vanilla/images/stick.png", "",
                  "", "../items/vanilla/images/stick.png", ""
                ],
                names: [
                  "", "Charcoal Sand Ingot", "",
                  "", "Stick", "",
                  "", "Stick", ""
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/custom_items/charcoal_sand_shovel.png",
                outputName: "Charcoal Sand Shovel",
                outputLink: ""
              },
              {
                grid: [
                  "", "", "../items/custom_items/charcoal_sand_ingot.png",
                  "", "", "../items/vanilla/images/stick.png",
                  "", "", "../items/vanilla/images/stick.png"
                ],
                names: [
                  "", "", "Charcoal Sand Ingot",
                  "", "", "Stick",
                  "", "", "Stick"
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/custom_items/charcoal_sand_shovel.png",
                outputName: "Charcoal Sand Shovel",
                outputLink: ""
              },
            ],
          },
          {
            id: "charcoal sand sickle",
            label: "Charcoal Sand Sickle",
            recipes: [
              {
                grid: [
                  "", "../items/custom_items/charcoal_sand_ingot.png", "../items/custom_items/charcoal_sand_ingot.png",
                  "", "../items/vanilla/images/stick.png", "../items/custom_items/charcoal_sand_ingot.png",
                  "../items/vanilla/images/stick.png", "", ""
                ],
                names: [
                  "", "Charcoal Sand Ingot", "Charcoal Sand Ingot",
                  "", "Stick", "Charcoal Sand Ingot",
                  "Stick", "", ""
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/custom_items/charcoal_sand_sickle.png",
                outputName: "Charcoal Sand Sickle",
                outputLink: ""
              },
            ],
          },
        ],
      },
      {
        id: "ghost seek",
        label: "Ghost Seek",
        children: [
          {
            id: "makeshift ghost seek",
            label: "Makeshift Ghost Seek",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/gold_ingot.png", "", "../items/vanilla/images/gold_ingot.png",
                  "../items/mob_drops/images/kakatsumuri_glowing_tip.png", "../items/vanilla/images/tinted_glass.png", "../items/mob_drops/images/kakatsumuri_glowing_tip.png",
                  "", "../items/mob_drops/images/hisoishi_shell.png", ""
                ],
                names: [
                  "Gold Ingot", "", "Gold Ingot",
                  "Kakatsumuri Glowing Tip", "Tinted Glass", "Kakatsumuri Glowing Tip",
                  "", "Hisoishi Shell", ""
                ],
                links: [
                  "","","",
                  PATH.list + "kakatsumuri_glowing_tip","", PATH.list + "kakatsumuri_glowing_tip",
                  "", PATH.list + "hisoishi_shell",""
                ],
                output: "../items/custom_items/ghost_seek.png",
                outputName: "Makeshift Ghost Seek",
                outputLink: ""
              },
            ],
          },
          {
            id: "repaired ghost seek",
            label: "Repaired Ghost Seek",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/diamond.png", "../items/custom_items/hyalos_incipient.png", "../items/vanilla/images/diamond.png",
                  "../items/mob_drops/images/swarmshocker_jelly.png", "../items/custom_items/ghost_seek.png", "../items/mob_drops/images/swarmshocker_jelly.png",
                  "../items/mob_drops/images/swarmshocker_charged_powder.png", "../items/vanilla/images/diamond.png", "../items/mob_drops/images/swarmshocker_charged_powder.png"
                ],
                names: [
                  "Diamond", "Hyalos Incipient", "Diamond",
                  "Swarmhoarder Jelly", "Makeshift Ghost Seek", "Swarmhoarder Jelly",
                  "Swarmshocker Charged Powder", "Diamond", "Swarmshocker Charged Powder"
                ],
                links: [
                  "","","",
                  PATH.list + "swarmhoarder_jelly","", PATH.list + "swarmhoarder_jelly",
                  PATH.list + "swarmshocker_charged_powder","", PATH.list + "swarmshocker_charged_powder"
                ],
                output: "../items/custom_items/ghost_seek.png",
                outputName: "Repaired Ghost Seek",
                outputLink: ""
              },
            ],
          },
          {
            id: "refined ghost seek",
            label: "Refined Ghost Seek",
            recipes: [
              {
                grid: [
                  "../items/mob_drops/images/hisomukuro_rib.png", "../items/mob_drops/images/buroguro_lantern.png", "../items/mob_drops/images/hisomukuro_rib.png",
                  "../items/custom_items/hyalos_incipient.png", "../items/custom_items/ghost_seek.png", "../items/custom_items/hyalos_manifest.png",
                  "../items/mob_drops/images/hisomukuro_rib.png", "../items/mob_drops/images/buroguro_lantern.png", "../items/mob_drops/images/hisomukuro_rib.png"
                ],
                names: [
                  "Hisomukuro Rib", "Buroguro Lantern", "Hisomukuro Rib",
                  "Hyalos Incipient", "Repaired Ghost Seek", "Hyalos Manifest",
                  "Hisomukuro Rib", "Buroguro Lantern", "Hisomukuro Rib"
                ],
                links: [
                  PATH.list + "hisomukuro_rib", PATH.list + "buroguro_lantern", PATH.list + "hisomukuro_rib",
                  "","","",
                  PATH.list + "hisomukuro_rib", PATH.list + "buroguro_lantern", PATH.list + "hisomukuro_rib"
                ],
                output: "../items/custom_items/ghost_seek.png",
                outputName: "Refined Ghost Seek",
                outputLink: ""
              },
            ],
          },
        ]
      },
      {
        id: "night vision goggles",
        label: "Night Vision Goggles",
        children: [
          {
            id: "night vision goggles buh",
            label: "Night Vision Goggles",
            recipes: [
              {
                grid: [
                  "../items/mob_drops/images/buroguro_lantern.png", "../items/mob_drops/images/swarmshocker_jelly.png", "../items/mob_drops/images/buroguro_lantern.png",
                  "../items/vanilla/images/iron_ingot.png", "../items/custom_items/charcoal_sand_ingot.png", "../items/vanilla/images/iron_ingot.png",
                  "../items/vanilla/images/iron_ingot.png", "", "../items/vanilla/images/iron_ingot.png"
                ],
                names: [
                  "Buroguro Lantern", "Swarmhoarder Jelly", "Buroguro Lantern",
                  "Iron Ingot", "Charcoal Sand Ingot", "Iron Ingot",
                  "Iron Ingot", "", "Iron Ingot"
                ],
                links: [
                  PATH.list + "buroguro_lantern", PATH.list + "swarmhoarder_jelly", PATH.list + "buroguro_lantern",
                  "","","",
                  "","",""
                ],
                output: "../items/custom_items/night_vision_goggles.png",
                outputName: "Night Vision Goggles",
                outputLink: ""
              },
              {
                grid: [
                  "../items/mob_drops/images/buroguro_lantern.png", "../items/mob_drops/images/corpse_weeper_eye.png", "../items/mob_drops/images/buroguro_lantern.png",
                  "../items/vanilla/images/iron_ingot.png", "../items/custom_items/charcoal_sand_ingot.png", "../items/vanilla/images/iron_ingot.png",
                  "../items/vanilla/images/iron_ingot.png", "", "../items/vanilla/images/iron_ingot.png"
                ],
                names: [
                  "Buroguro Lantern", "Corpse Weeper Eye", "Buroguro Lantern",
                  "Iron Ingot", "Charcoal Sand Ingot", "Iron Ingot",
                  "Iron Ingot", "", "Iron Ingot"
                ],
                links: [
                  PATH.list + "buroguro_lantern", PATH.list + "corpse_weeper_eye", PATH.list + "buroguro_lantern",
                  "","","",
                  "","",""
                ],
                output: "../items/custom_items/night_vision_goggles.png",
                outputName: "Night Vision Goggles",
                outputLink: ""
              },
            ],
          },
        ]
      },
      {
        id: "scaled umbrella",
        label: "Scaled Umbrella",
        children: [
          {
            id: "scaled umbrella buh",
            label: "Scaled Umbrella",
            recipes: [
              {
                grid: [
                  "../items/custom_items/charcoal_sand_ingot.png", "../items/custom_items/charcoal_sand_ingot.png", "../items/custom_items/charcoal_sand_ingot.png",
                  "../items/custom_items/charcoal_sand_ingot.png", "../items/vanilla/images/shield.png", "../items/custom_items/charcoal_sand_ingot.png",
                  "../items/vanilla/images/iron_ingot.png", "../items/vanilla/images/stick.png", "../items/vanilla/images/iron_ingot.png"
                ],
                names: [
                  "Charcoal Sand Ingot", "Charcoal Sand Ingot", "Charcoal Sand Ingot",
                  "Charcoal Sand Ingot", "Shield", "Charcoal Sand Ingot",
                  "Iron Ingot", "Stick", "Iron Ingot"
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/custom_items/scaled_umbrella.png",
                outputName: "Scaled Umbrella",
                outputLink: ""
              },
            ],
          },
        ]
      },
      {
        id: "sickles",
        label: "Sickles",
        children: [
          {
            id: "wooden sickle",
            label: "Wooden Sickle",
            recipes: [
              {
                grid: [
                  "", "../items/vanilla/images/plank.png", "../items/vanilla/images/plank.png",
                  "", "../items/vanilla/images/stick.png", "../items/vanilla/images/plank.png",
                  "../items/vanilla/images/stick.png", "", ""
                ],
                names: [
                  "", "Wooden Plank", "Wooden Plank",
                  "", "Stick", "Wooden Plank",
                  "Stick", "", ""
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/custom_items/wooden_sickle.png",
                outputName: "Wooden Sickle",
                outputLink: ""
              },
            ],
          },
          {
            id: "stone sickle",
            label: "Stone Sickle",
            recipes: [
              {
                grid: [
                  "", "../items/vanilla/images/cobblestone.png", "../items/vanilla/images/cobblestone.png",
                  "", "../items/vanilla/images/stick.png", "../items/vanilla/images/cobblestone.png",
                  "../items/vanilla/images/stick.png", "", ""
                ],
                names: [
                  "", "Cobblestone", "Cobblestone",
                  "", "Stick", "Cobblestone",
                  "Stick", "", ""
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/custom_items/stone_sickle.png",
                outputName: "Stone Sickle",
                outputLink: ""
              },
            ],
          },
          {
            id: "iron sickle",
            label: "Iron Sickle",
            recipes: [
              {
                grid: [
                  "", "../items/vanilla/images/iron_ingot.png", "../items/vanilla/images/iron_ingot.png",
                  "", "../items/vanilla/images/stick.png", "../items/vanilla/images/iron_ingot.png",
                  "../items/vanilla/images/stick.png", "", ""
                ],
                names: [
                  "", "Iron Ingot", "Iron Ingot",
                  "", "Stick", "Iron Ingot",
                  "Stick", "", ""
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/custom_items/iron_sickle.png",
                outputName: "Iron Sickle",
                outputLink: ""
              },
            ],
          },
          {
            id: "golden sickle",
            label: "Golden Sickle",
            recipes: [
              {
                grid: [
                  "", "../items/vanilla/images/gold_ingot.png", "../items/vanilla/images/gold_ingot.png",
                  "", "../items/vanilla/images/stick.png", "../items/vanilla/images/gold_ingot.png",
                  "../items/vanilla/images/stick.png", "", ""
                ],
                names: [
                  "", "Gold Ingot", "Gold Ingot",
                  "", "Stick", "Gold Ingot",
                  "Stick", "", ""
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/custom_items/golden_sickle.png",
                outputName: "Golden Sickle",
                outputLink: ""
              },
            ],
          },
          {
            id: "diamond sickle",
            label: "Diamond Sickle",
            recipes: [
              {
                grid: [
                  "", "../items/vanilla/images/diamond.png", "../items/vanilla/images/diamond.png",
                  "", "../items/vanilla/images/stick.png", "../items/vanilla/images/diamond.png",
                  "../items/vanilla/images/stick.png", "", ""
                ],
                names: [
                  "", "Diamond", "Diamond",
                  "", "Stick", "Diamond",
                  "Stick", "", ""
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/custom_items/diamond_sickle.png",
                outputName: "Diamond Sickle",
                outputLink: ""
              },
            ],
          },
        ],
      },
      {
        id: "spined targe",
        label: "Spined Targe",
        children: [
          {
            id: "spined targe buh",
            label: "Spined Targe",
            recipes: [
              {
                grid: [
                  "../items/custom_items/charcoal_sand_ingot.png", "../items/custom_items/charcoal_sand_ingot.png", "../items/custom_items/charcoal_sand_ingot.png",
                  "../items/custom_items/charcoal_sand_ingot.png", "../items/vanilla/images/shield.png", "../items/custom_items/charcoal_sand_ingot.png",
                  "../items/custom_items/charcoal_sand_ingot.png", "../items/custom_items/charcoal_sand_ingot.png", "../items/custom_items/charcoal_sand_ingot.png"
                ],
                names: [
                  "Charcoal Sand Ingot", "Charcoal Sand Ingot", "Charcoal Sand Ingot",
                  "Charcoal Sand Ingot", "Shield", "Charcoal Sand Ingot",
                  "Charcoal Sand Ingot", "Charcoal Sand Ingot", "Charcoal Sand Ingot"
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/custom_items/spined_targe.png",
                outputName: "Spined Targe",
                outputLink: ""
              },
            ],
          },
        ]
      },
      {
        id: "spyglass",
        label: "Spyglass",
        children: [
          {
            id: "spyglass buh",
            label: "Spyglass",
            recipes: [
              {
                grid: [
                  "", "../items/vanilla/images/button.png", "../items/mob_drops/images/corpse_weeper_eye.png",
                  "", "../items/vanilla/images/iron_ingot.png", "../items/vanilla/images/button.png",
                  "../items/vanilla/images/cyan_terracotta.png", "", ""
                ],
                names: [
                  "", "Button", "Corpse Weeper Eye",
                  "", "Iron Ingot", "Button",
                  "Cyan Terracotta", "", ""
                ],
                links: [
                  "","", PATH.list + "corpse_weeper_eye",
                  "","","",
                  "","",""
                ],
                output: "../items/custom_items/spyglass.png",
                outputName: "Spyglass",
                outputLink: ""
              },
            ],
          },
        ]
      },
      {
        id: "lenses",
        label: "Lenses",
        children: [
          {
            id: "hyalos incipient",
            label: "Hyalos Incipient",
            recipes: [
              {
                grid: [
                  "../items/mob_drops/images/splitjaw_gunk.png", "../items/custom_items/charcoal_sand_ingot.png", "../items/mob_drops/images/splitjaw_gunk.png",
                  "../items/custom_items/charcoal_sand_ingot.png", "../items/vanilla/images/tinted_glass.png", "../items/custom_items/charcoal_sand_ingot.png",
                  "../items/mob_drops/images/splitjaw_gunk.png", "../items/custom_items/charcoal_sand_ingot.png", "../items/mob_drops/images/splitjaw_gunk.png"
                ],
                names: [
                  "Splitjaw Gunk", "Charcoal Sand Ingot", "Splitjaw Gunk",
                  "Charcoal Sand Ingot", "Tinted Glass", "Charcoal Sand Ingot",
                  "Splitjaw Gunk", "Charcoal Sand Ingot", "Splitjaw Gunk"
                ],
                links: [
                  PATH.list + "splitjaw_gunk","", PATH.list + "splitjaw_gunk",
                  "","","",
                  PATH.list + "splitjaw_gunk","", PATH.list + "splitjaw_gunk"
                ],
                output: "../items/custom_items/hyalos_incipient.png",
                outputName: "Hyalos Incipient",
                outputLink: ""
              },
            ],
          },
          {
            id: "hyalos manifest",
            label: "Hyalos Manifest",
            recipes: [
              {
                grid: [
                  "../items/custom_items/charcoal_sand_ingot.png", "../items/custom_items/charcoal_sand_ingot.png", "../items/custom_items/charcoal_sand_ingot.png",
                  "../items/custom_items/charcoal_sand_ingot.png", "../items/custom_items/hyalos_incipient.png", "../items/custom_items/charcoal_sand_ingot.png",
                  "../items/custom_items/charcoal_sand_ingot.png", "../items/custom_items/charcoal_sand_ingot.png", "../items/custom_items/charcoal_sand_ingot.png"
                ],
                names: [
                  "Charcoal Sand Ingot", "Charcoal Sand Ingot", "Charcoal Sand Ingot",
                  "Charcoal Sand Ingot", "Hyalos Incipient", "Charcoal Sand Ingot",
                  "Charcoal Sand Ingot", "Charcoal Sand Ingot", "Charcoal Sand Ingot"
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/custom_items/hyalos_manifest.png",
                outputName: "Hyalos Manifest",
                outputLink: ""
              },
            ],
          },
        ]
      },
      {
        id: "arrows",
        label: "Arrows",
        children: [
          {
            id: "arrow of harming",
            label: "Arrow of Harming",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/arrow.png", "../items/vanilla/images/arrow.png", "../items/vanilla/images/arrow.png",
                  "../items/vanilla/images/arrow.png", "../items/custom_items/black_flask.png", "../items/vanilla/images/arrow.png",
                  "../items/vanilla/images/arrow.png", "../items/vanilla/images/arrow.png", "../items/vanilla/images/arrow.png"
                ],
                names: [
                  "Arrow", "Arrow", "Arrow",
                  "Arrow", "Black Flask", "Arrow",
                  "Arrow", "Arrow", "Arrow"
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/tipped_arrow_harming.png",
                outputName: "Arrow of Harming",
                outputLink: ""
              },
            ],
          },
        ],
      },
    ]
  },
  {
    id: "potions",
    label: "Potions",
    children: [
      {
        id: "haste",
        label: "Haste",
        children: [
          {
            id: "haste potion",
            label: "Haste Potion",
            brewings: [
              {
                slots: [
                  { image: "../items/vanilla/images/blaze_powder.png", name: "Blaze Powder", link: "", x: -38, y: 0 },
                  { image: "../items/custom_items/haste_paste.png", name: "Haste Paste", link: "", x: 140, y: 0 },
                  { image: "../items/vanilla/images/water_bottle.png", name: "Water Bottle", link: "", x: 75, y: 97 },
                  { image: "../items/vanilla/images/water_bottle.png", name: "Water Bottle", link: "", x: 205, y: 97 },
                  { image: "../items/vanilla/images/water_bottle.png", name: "Water Bottle", link: "", x: 140, y: 118 }
                ],
              },
            ],
          },
          {
            id: "haste potion extended",
            label: "Haste Potion (extended)",
            brewings: [
              {
                slots: [
                  { image: "../items/vanilla/images/blaze_powder.png", name: "Blaze Powder", link: "", x: -38, y: 0 },
                  { image: "../items/vanilla/images/redstone.png", name: "Redstone", link: "", x: 140, y: 0 },
                  { image: "../items/custom_items/haste_potion.png", name: "Haste Potion", link: "", x: 75, y: 97 },
                  { image: "../items/custom_items/haste_potion.png", name: "Haste Potion", link: "", x: 205, y: 97 },
                  { image: "../items/custom_items/haste_potion.png", name: "Haste Potion", link: "", x: 140, y: 118 }
                ],
              },
            ],
          },
          {
            id: "haste potion upgraded",
            label: "Haste Potion (upgraded)",
            brewings: [
              {
                slots: [
                  { image: "../items/vanilla/images/blaze_powder.png", name: "Blaze Powder", link: "", x: -38, y: 0 },
                  { image: "../items/vanilla/images/glowstone_dust.png", name: "Glowstone Dust", link: "", x: 140, y: 0 },
                  { image: "../items/custom_items/haste_potion.png", name: "Haste Potion", link: "", x: 75, y: 97 },
                  { image: "../items/custom_items/haste_potion.png", name: "Haste Potion", link: "", x: 205, y: 97 },
                  { image: "../items/custom_items/haste_potion.png", name: "Haste Potion", link: "", x: 140, y: 118 }
                ],
              },
            ],
          },
        ],
      },
      {
        id: "potion of fire resistance",
        label: "Potion of Fire Resistance",
        children: [
          {
            id: "potion of fire resistance buh",
            label: "Potion of Fire Resistance",
            brewings: [
              {
                slots: [
                  { image: "../items/vanilla/images/blaze_powder.png", name: "Blaze Powder", link: "", x: -38, y: 0 },
                  { image: "../items/mob_drops/images/virinsipede_antlers.png", name: "Virinsipede Antlers", link: PATH.list + "virinsipede_antlers", x: 140, y: 0 },
                  { image: "../items/vanilla/images/water_bottle.png", name: "Water Bottle", link: "", x: 75, y: 97 },
                  { image: "../items/vanilla/images/water_bottle.png", name: "Water Bottle", link: "", x: 205, y: 97 },
                  { image: "../items/vanilla/images/water_bottle.png", name: "Water Bottle", link: "", x: 140, y: 118 }
                ],
              },
            ],
          },
        ],
      },
      {
        id: "potion of night vision",
        label: "Potion of Night Vision",
        children: [
          {
            id: "potion of night vision buh",
            label: "Potion of Night Vision",
            brewings: [
              {
                slots: [
                  { image: "../items/vanilla/images/blaze_powder.png", name: "Blaze Powder", link: "", x: -38, y: 0 },
                  { image: "../items/mob_drops/images/hashofu_eye.png", name: "Hashofu Eye", link: PATH.list + "hashofu_eye", x: 140, y: 0 },
                  { image: "../items/vanilla/images/water_bottle.png", name: "Water Bottle", link: "", x: 75, y: 97 },
                  { image: "../items/vanilla/images/water_bottle.png", name: "Water Bottle", link: "", x: 205, y: 97 },
                  { image: "../items/vanilla/images/water_bottle.png", name: "Water Bottle", link: "", x: 140, y: 118 }
                ],
              },
              {
                slots: [
                  { image: "../items/vanilla/images/blaze_powder.png", name: "Blaze Powder", link: "", x: -38, y: 0 },
                  { image: "../items/mob_drops/images/kakatsumuri_glowing_tip.png", name: "Kakatsumuri Glowing Tip", link: PATH.list + "kakatsumuri_glowing_tip", x: 140, y: 0 },
                  { image: "../items/vanilla/images/water_bottle.png", name: "Water Bottle", link: "", x: 75, y: 97 },
                  { image: "../items/vanilla/images/water_bottle.png", name: "Water Bottle", link: "", x: 205, y: 97 },
                  { image: "../items/vanilla/images/water_bottle.png", name: "Water Bottle", link: "", x: 140, y: 118 }
                ],
              },
            ],
          },
        ],
      },
      {
        id: "potion of regeneration",
        label: "Potion of Regeneration",
        children: [
          {
            id: "potion of regeneration buh",
            label: "Potion of Regeneration",
            brewings: [
              {
                slots: [
                  { image: "../items/vanilla/images/blaze_powder.png", name: "Blaze Powder", link: "", x: -38, y: 0 },
                  { image: "../items/mob_drops/images/parasitic_watershrooms.png", name: "Parasitic Watershrooms", link: PATH.list + "parasitic_watershrooms", x: 140, y: 0 },
                  { image: "../items/vanilla/images/water_bottle.png", name: "Water Bottle", link: "", x: 75, y: 97 },
                  { image: "../items/vanilla/images/water_bottle.png", name: "Water Bottle", link: "", x: 205, y: 97 },
                  { image: "../items/vanilla/images/water_bottle.png", name: "Water Bottle", link: "", x: 140, y: 118 }
                ],
              },
            ],
          },
        ],
      },
      {
        id: "potion of slowness",
        label: "Potion of Slowness",
        children: [
          {
            id: "potion of slowness buh",
            label: "Potion of Slowness",
            brewings: [
              {
                slots: [
                  { image: "../items/vanilla/images/blaze_powder.png", name: "Blaze Powder", link: "", x: -38, y: 0 },
                  { image: "../items/mob_drops/images/splitjaw_gunk.png", name: "Splitjaw Gunk", link: PATH.list + "splitjaw_gunk", x: 140, y: 0 },
                  { image: "../items/vanilla/images/water_bottle.png", name: "Water Bottle", link: "", x: 75, y: 97 },
                  { image: "../items/vanilla/images/water_bottle.png", name: "Water Bottle", link: "", x: 205, y: 97 },
                  { image: "../items/vanilla/images/water_bottle.png", name: "Water Bottle", link: "", x: 140, y: 118 }
                ],
              },
              {
                slots: [
                  { image: "../items/vanilla/images/blaze_powder.png", name: "Blaze Powder", link: "", x: -38, y: 0 },
                  { image: "../items/mob_drops/images/abyssal_snail_gunk.png", name: "Abyssal Snail Gunk", link: PATH.list + "abyssal_snail_gunk", x: 140, y: 0 },
                  { image: "../items/vanilla/images/water_bottle.png", name: "Water Bottle", link: "", x: 75, y: 97 },
                  { image: "../items/vanilla/images/water_bottle.png", name: "Water Bottle", link: "", x: 205, y: 97 },
                  { image: "../items/vanilla/images/water_bottle.png", name: "Water Bottle", link: "", x: 140, y: 118 }
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "other",
    label: "Other",
    children: [
      {
        id: "other buh",
        label: "Other",
        children: [
          {
            id: "bell",
            label: "Bell",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/slab.png", "../items/vanilla/images/slab.png", "../items/vanilla/images/slab.png",
                  "../items/vanilla/images/fence.png", "../items/vanilla/images/block_of_gold.png", "../items/vanilla/images/fence.png",
                  "../items/vanilla/images/fence.png", "../items/vanilla/images/iron_nugget.png", "../items/vanilla/images/fence.png"
                ],
                names: [
                  "Wooden Slab", "Wooden Slab", "Wooden Slab",
                  "Wooden Fence", "Block of Gold", "Wooden Fence",
                  "Wooden Fence", "Iron Nugget", "Wooden Fence"
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/bell.png",
                outputName: "Bell",
                outputLink: ""
              },
            ],
          },
          {
            id: "blaze powder",
            label: "Blaze Powder",
            recipes: [
              {
                grid: [
                  "../items/mob_drops/images/rohana_tail.png", "", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Rohana Tail", "", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  PATH.list + "rohana_tail","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/blaze_powder.png",
                outputName: "Blaze Powder (2)",
                outputLink: ""
              },
              {
                grid: [
                  "../items/mob_drops/images/virinsipede_antlers.png", "", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Virinsipede Antlers", "", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  PATH.list + "virinsipede_antlers","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/blaze_powder.png",
                outputName: "Blaze Powder (2)",
                outputLink: ""
              },
            ],
          },
          {
            id: "book",
            label: "Book",
            recipes: [
              {
                grid: [
                  "../items/mob_drops/images/silkfang_silk.png", "../items/vanilla/images/paper.png", "",
                  "../items/mob_drops/images/silkfang_silk.png", "../items/vanilla/images/paper.png", "",
                  "../items/mob_drops/images/silkfang_silk.png", "../items/vanilla/images/paper.png", ""
                ],
                names: [
                  "Silkfang Silk", "Paper", "",
                  "Silkfang Silk", "Paper", "",
                  "Silkfang Silk", "Paper", ""
                ],
                links: [
                  PATH.list + "silkfang_silk","","",
                  PATH.list + "silkfang_silk","","",
                  PATH.list + "silkfang_silk","",""
                ],
                output: "../items/vanilla/images/book.png",
                outputName: "Book",
                outputLink: ""
              },
              {
                grid: [
                  "../items/mob_drops/images/kuongatari_silk.png", "../items/vanilla/images/paper.png", "",
                  "../items/mob_drops/images/kuongatari_silk.png", "../items/vanilla/images/paper.png", "",
                  "../items/mob_drops/images/kuongatari_silk.png", "../items/vanilla/images/paper.png", ""
                ],
                names: [
                  "Kuongatari Silk", "Paper", "",
                  "Kuongatari Silk", "Paper", "",
                  "Kuongatari Silk", "Paper", ""
                ],
                links: [
                  PATH.list + "kuongatari_silk","","",
                  PATH.list + "kuongatari_silk","","",
                  PATH.list + "kuongatari_silk","",""
                ],
                output: "../items/vanilla/images/book.png",
                outputName: "Book",
                outputLink: ""
              },
              {
                grid: [
                  "../items/mob_drops/images/stinger_wing.png", "../items/vanilla/images/paper.png", "",
                  "../items/mob_drops/images/stinger_wing.png", "../items/vanilla/images/paper.png", "",
                  "../items/mob_drops/images/stinger_wing.png", "../items/vanilla/images/paper.png", ""
                ],
                names: [
                  "Stinger Wing", "Paper", "",
                  "Stinger Wing", "Paper", "",
                  "Stinger Wing", "Paper", ""
                ],
                links: [
                  PATH.list + "stinger_wing","","",
                  PATH.list + "stinger_wing","","",
                  PATH.list + "stinger_wing","",""
                ],
                output: "../items/vanilla/images/book.png",
                outputName: "Book",
                outputLink: ""
              },
            ],
          },
          {
            id: "bundle",
            label: "Bundle",
            recipes: [
              {
                grid: [
                  "../items/mob_drops/images/fuwagi_hide.png", "../items/mob_drops/images/plant_matter.png", "../items/mob_drops/images/silkfang_silk.png",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Fuwagi Hide", "Plant Matter", "Silkfang Silk",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  PATH.list + "fuwagi_hide", PATH.list + "plant_matter", PATH.list + "silkfang_silk",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/bundle.png",
                outputName: "Bundle",
                outputLink: ""
              },
            ],
          },
          {
            id: "glow ink sac",
            label: "Glow Ink Sac",
            recipes: [
              {
                grid: [
                  "../items/mob_drops/images/rohana_powder.png", "../items/mob_drops/images/kazura_squid_ink_sac.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Rohana Powder", "Kazura Squid Ink Sac", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  PATH.list + "rohana_powder", PATH.list + "kazura_squid_ink_sac","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/glow_ink_sac.png",
                outputName: "Glow Ink Sac",
                outputLink: ""
              },
              {
                grid: [
                  "../items/mob_drops/images/rohana_powder.png", "../items/mob_drops/images/makihige_ink_sac.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Rohana Powder", "Makihige Ink Sac", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  PATH.list + "rohana_powder", PATH.list + "makihige_ink_sac","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/glow_ink_sac.png",
                outputName: "Glow Ink Sac",
                outputLink: ""
              },
            ],
          },
          {
            id: "glow item frame",
            label: "Glow Item Frame",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/item_frame.png", "../items/mob_drops/images/kakatsumuri_glowing_tip.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Item Frame", "Kakatsumuri Glowing Tip", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  "", PATH.list + "kakatsumuri_glowing_tip","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/glow_item_frame.png",
                outputName: "Glow Item Frame",
                outputLink: ""
              },
            ],
          },
          {
            id: "lead",
            label: "Lead",
            recipes: [
              {
                grid: [
                  "../items/mob_drops/images/abyssal_snail_gunk.png", "../items/mob_drops/images/abyssal_snail_gunk.png", "",
                  "../items/mob_drops/images/abyssal_snail_gunk.png", "../items/mob_drops/images/silkfang_silk.png", "",
                  "", "", "../items/mob_drops/images/abyssal_snail_gunk.png"
                ],
                names: [
                  "Abyssal Snail Gunk", "Abyssal Snail Gunk", "",
                  "Abyssal Snail Gunk", "Silkfang Silk", "",
                  "", "", "Abyssal Snail Gunk"
                ],
                links: [
                  PATH.list + "abyssal_snail_gunk", PATH.list + "abyssal_snail_gunk","",
                  PATH.list + "abyssal_snail_gunk", PATH.list + "silkfang_silk","",
                  "","", PATH.list + "abyssal_snail_gunk"
                ],
                output: "../items/vanilla/images/lead.png",
                outputName: "Lead (2)",
                outputLink: ""
              },
              {
                grid: [
                  "../items/mob_drops/images/splitjaw_gunk.png", "../items/mob_drops/images/splitjaw_gunk.png", "",
                  "../items/mob_drops/images/splitjaw_gunk.png", "../items/mob_drops/images/silkfang_silk.png", "",
                  "", "", "../items/mob_drops/images/splitjaw_gunk.png"
                ],
                names: [
                  "Splitjaw Gunk", "Splitjaw Gunk", "",
                  "Splitjaw Gunk", "Silkfang Silk", "",
                  "", "", "Splitjaw Gunk"
                ],
                links: [
                  PATH.list + "splitjaw_gunk", PATH.list + "splitjaw_gunk","",
                  PATH.list + "splitjaw_gunk", PATH.list + "silkfang_silk","",
                  "","", PATH.list + "splitjaw_gunk"
                ],
                output: "../items/vanilla/images/lead.png",
                outputName: "Lead (2)",
                outputLink: ""
              },
              {
                grid: [
                  "../items/mob_drops/images/abyssal_snail_gunk.png", "../items/mob_drops/images/abyssal_snail_gunk.png", "",
                  "../items/mob_drops/images/abyssal_snail_gunk.png", "../items/mob_drops/images/kuongatari_silk.png", "",
                  "", "", "../items/mob_drops/images/abyssal_snail_gunk.png"
                ],
                names: [
                  "Abyssal Snail Gunk", "Abyssal Snail Gunk", "",
                  "Abyssal Snail Gunk", "Kuongatari Silk", "",
                  "", "", "Abyssal Snail Gunk"
                ],
                links: [
                  PATH.list + "abyssal_snail_gunk", PATH.list + "abyssal_snail_gunk","",
                  PATH.list + "abyssal_snail_gunk", PATH.list + "kuongatari_silk","",
                  "","", PATH.list + "abyssal_snail_gunk"
                ],
                output: "../items/vanilla/images/lead.png",
                outputName: "Lead (2)",
                outputLink: ""
              },
              {
                grid: [
                  "../items/mob_drops/images/splitjaw_gunk.png", "../items/mob_drops/images/splitjaw_gunk.png", "",
                  "../items/mob_drops/images/splitjaw_gunk.png", "../items/mob_drops/images/kuongatari_silk.png", "",
                  "", "", "../items/mob_drops/images/splitjaw_gunk.png"
                ],
                names: [
                  "Splitjaw Gunk", "Splitjaw Gunk", "",
                  "Splitjaw Gunk", "Kuongatari Silk", "",
                  "", "", "Splitjaw Gunk"
                ],
                links: [
                  PATH.list + "splitjaw_gunk", PATH.list + "splitjaw_gunk","",
                  PATH.list + "splitjaw_gunk", PATH.list + "kuongatari_silk","",
                  "","", PATH.list + "splitjaw_gunk"
                ],
                output: "../items/vanilla/images/lead.png",
                outputName: "Lead (2)",
                outputLink: ""
              },
            ],
          },
          {
            id: "magma cream",
            label: "Magma Cream",
            recipes: [
              {
                grid: [
                  "../items/mob_drops/images/splitjaw_gunk.png", "../items/mob_drops/images/swarmshocker_charged_powder.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Splitjaw Gunk", "Swarmshocker Charged Powder", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  PATH.list + "splitjaw_gunk", PATH.list + "swarmshocker_charged_powder","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/magma_cream.png",
                outputName: "Magma Cream",
                outputLink: ""
              },
              {
                grid: [
                  "../items/mob_drops/images/abyssal_snail_gunk.png", "../items/mob_drops/images/swarmshocker_charged_powder.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Abyssal Snail Gunk", "Swarmshocker Charged Powder", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  PATH.list + "abyssal_snail_gunk", PATH.list + "swarmshocker_charged_powder","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/magma_cream.png",
                outputName: "Magma Cream",
                outputLink: ""
              },
              {
                grid: [
                  "../items/mob_drops/images/splitjaw_gunk.png", "../items/mob_drops/images/swarmshocker_jelly.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Splitjaw Gunk", "Swarmhoarder Jelly", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  PATH.list + "splitjaw_gunk", PATH.list + "swarmhoarder_jelly","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/magma_cream.png",
                outputName: "Magma Cream",
                outputLink: ""
              },
            ],
          },
          {
            id: "name tag",
            label: "Name Tag",
            recipes: [
              {
                grid: [
                  "", "../items/mob_drops/images/silkfang_silk.png", "../items/mob_drops/images/silkfang_silk.png",
                  "../items/vanilla/images/paper.png", "../items/mob_drops/images/makihige_ink_sac.png", "../items/vanilla/images/paper.png",
                  "../items/vanilla/images/paper.png", "../items/vanilla/images/paper.png", "../items/vanilla/images/paper.png"
                ],
                names: [
                  "", "Silkfang Silk", "Silkfang Silk",
                  "Paper", "Makihige Ink Sac", "Paper",
                  "Paper", "Paper", "Paper"
                ],
                links: [
                  "", PATH.list + "silkfang_silk", PATH.list + "silkfang_silk",
                  "", PATH.list + "makihige_ink_sac","",
                  "","",""
                ],
                output: "../items/vanilla/images/name_tag.png",
                outputName: "Name Tag",
                outputLink: ""
              },
              {
                grid: [
                  "", "../items/mob_drops/images/silkfang_silk.png", "../items/mob_drops/images/silkfang_silk.png",
                  "../items/vanilla/images/paper.png", "../items/mob_drops/images/kazura_squid_ink_sac.png", "../items/vanilla/images/paper.png",
                  "../items/vanilla/images/paper.png", "../items/vanilla/images/paper.png", "../items/vanilla/images/paper.png"
                ],
                names: [
                  "", "Silkfang Silk", "Silkfang Silk",
                  "Paper", "Kazura Squid Ink Sac", "Paper",
                  "Paper", "Paper", "Paper"
                ],
                links: [
                  "", PATH.list + "silkfang_silk", PATH.list + "silkfang_silk",
                  "", PATH.list + "kazura_squid_ink_sac","",
                  "","",""
                ],
                output: "../items/vanilla/images/name_tag.png",
                outputName: "Name Tag",
                outputLink: ""
              },
              {
                grid: [
                  "", "../items/mob_drops/images/kuongatari_silk.png", "../items/mob_drops/images/kuongatari_silk.png",
                  "../items/vanilla/images/paper.png", "../items/mob_drops/images/makihige_ink_sac.png", "../items/vanilla/images/paper.png",
                  "../items/vanilla/images/paper.png", "../items/vanilla/images/paper.png", "../items/vanilla/images/paper.png"
                ],
                names: [
                  "", "Kuongatari Silk", "Kuongatari Silk",
                  "Paper", "Makihige Ink Sac", "Paper",
                  "Paper", "Paper", "Paper"
                ],
                links: [
                  "", PATH.list + "kuongatari_silk", PATH.list + "kuongatari_silk",
                  "", PATH.list + "makihige_ink_sac","",
                  "","",""
                ],
                output: "../items/vanilla/images/name_tag.png",
                outputName: "Name Tag",
                outputLink: ""
              },
              {
                grid: [
                  "", "../items/mob_drops/images/kuongatari_silk.png", "../items/mob_drops/images/kuongatari_silk.png",
                  "../items/vanilla/images/paper.png", "../items/mob_drops/images/kazura_squid_ink_sac.png", "../items/vanilla/images/paper.png",
                  "../items/vanilla/images/paper.png", "../items/vanilla/images/paper.png", "../items/vanilla/images/paper.png"
                ],
                names: [
                  "", "Kuongatari Silk", "Kuongatari Silk",
                  "Paper", "Kazura Squid Ink Sac", "Paper",
                  "Paper", "Paper", "Paper"
                ],
                links: [
                  "", PATH.list + "kuongatari_silk", PATH.list + "kuongatari_silk",
                  "", PATH.list + "kazura_squid_ink_sac","",
                  "","",""
                ],
                output: "../items/vanilla/images/name_tag.png",
                outputName: "Name Tag",
                outputLink: ""
              },
            ],
          },
          {
            id: "netherite upgrade smithing template",
            label: "Netherite Upgrade Smithing Template",
            recipes: [
              {
                grid: [
                  "", "../items/mob_drops/images/silkfang_eye.png", "",
                  "../items/mob_drops/images/hashofu_eye.png", "../items/custom_items/blank_template_rune.png", "../items/mob_drops/images/tachikatana_claw.png",
                  "", "../items/mob_drops/images/stingerhead_eye.png", ""
                ],
                names: [
                  "", "Silkfang Eye", "",
                  "Hashofu Eye", "Blank Template Rune", "Tachikatana Claw",
                  "", "Stingerhead Eye", ""
                ],
                links: [
                  "", PATH.list + "silkfang_eye","",
                  PATH.list + "hashofu_eye","", PATH.list + "tachikatana_claw",
                  "", PATH.list + "stingerhead_eye",""
                ],
                output: "../items/vanilla/images/netherite_upgrade_smithing_template.png",
                outputName: "Netherite Upgrade Smithing Template",
                outputLink: ""
              },
            ],
          },
          {
            id: "nether wart",
            label: "Nether Wart",
            recipes: [
              {
                grid: [
                  "../items/mob_drops/images/splitjaw_scales.png", "", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Splitjaw Scales", "", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  PATH.list + "splitjaw_scales","","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/nether_wart.png",
                outputName: "Nether Wart",
                outputLink: ""
              },
            ],
          },
          {
            id: "paper",
            label: "Paper",
            recipes: [
              {
                grid: [
                  "../items/mob_drops/images/daikonchu_wing.png", "../items/mob_drops/images/daikonchu_wing.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Daikonchu Wing", "Daikonchu Wing", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  PATH.list + "daikonchu_wing", PATH.list + "daikonchu_wing","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/paper.png",
                outputName: "Paper",
                outputLink: ""
              },
              {
                grid: [
                  "../items/mob_drops/images/stinger_wing.png", "../items/mob_drops/images/stinger_wing.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Stinger Wing", "Stinger Wing", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  PATH.list + "stinger_wing", PATH.list + "stinger_wing","",
                  "","","",
                  "","",""
                ],
                output: "../items/vanilla/images/paper.png",
                outputName: "Paper",
                outputLink: ""
              },
            ],
          },
          {
            id: "powder snow bucket",
            label: "Powder Snow Bucket",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/snowball.png", "../items/mob_drops/images/octoliar_tentacle.png", "../items/vanilla/images/snowball.png",
                  "../items/mob_drops/images/octoliar_tentacle.png", "../items/vanilla/images/bucket.png", "../items/mob_drops/images/octoliar_tentacle.png",
                  "../items/vanilla/images/snowball.png", "../items/mob_drops/images/octoliar_tentacle.png", "../items/vanilla/images/snowball.png"
                ],
                names: [
                  "Snowball", "Octoliar Tentacle", "Snowball",
                  "Octoliar Tentacle", "Bucket", "Octoliar Tentacle",
                  "Snowball", "Octoliar Tentacle", "Snowball"
                ],
                links: [
                  "", PATH.list + "octoliar_tentacle","",
                  PATH.list + "octoliar_tentacle","", PATH.list + "octoliar_tentacle",
                  "", PATH.list + "octoliar_tentacle",""
                ],
                output: "../items/vanilla/images/powder_snow_bucket.png",
                outputName: "Powder Snow Bucket",
                outputLink: ""
              },
            ],
          },
          {
            id: "snowball",
            label: "Snowball",
            recipes: [
              {
                grid: [
                  "", "../items/mob_drops/images/octoliar_tentacle.png", "",
                  "../items/mob_drops/images/octoliar_tentacle.png", "", "../items/mob_drops/images/octoliar_tentacle.png",
                  "", "../items/mob_drops/images/octoliar_tentacle.png", ""
                ],
                names: [
                  "", "Octoliar Tentacle", "",
                  "Octoliar Tentacle", "", "Octoliar Tentacle",
                  "", "Octoliar Tentacle", ""
                ],
                links: [
                  "", PATH.list + "octoliar_tentacle","",
                  PATH.list + "octoliar_tentacle","", PATH.list + "octoliar_tentacle",
                  "", PATH.list + "octoliar_tentacle",""
                ],
                output: "../items/vanilla/images/snowball.png",
                outputName: "Snowball (16)",
                outputLink: ""
              },
            ],
          },
        ],
      },
      {
        id: "more other",
        label: "More Other",
        children: [
          {
            id: "black flask",
            label: "Black Flask",
            recipes: [
              {
                grid: [
                  "", "../items/mob_drops/images/hashofu_body.png", "",
                  "../items/mob_drops/images/yomotsubi_abdomen_cooked.png", "../items/mob_drops/images/stingerhead_eye.png", "../items/mob_drops/images/yomotsubi_abdomen_cooked.png",
                  "../items/mob_drops/images/yomotsubi_abdomen_cooked.png", "../items/custom_items/charcoal_sand_ingot.png", "../items/mob_drops/images/yomotsubi_abdomen_cooked.png"
                ],
                names: [
                  "", "Hashofu Body", "",
                  "Cooked Yomotsubi Abdomen", "Stingerhead Eye", "Cooked Yomotsubi Abdomen",
                  "Cooked Yomotsubi Abdomen", "Charcoal Sand Ingot", "Cooked Yomotsubi Abdomen"
                ],
                links: [
                  "", PATH.list + "hashofu_body","",
                  PATH.list + "cooked_yomotsubi_abdomen", PATH.list + "stingerhead_eye", PATH.list + "cooked_yomotsubi_abdomen",
                  PATH.list + "cooked_yomotsubi_abdomen","", PATH.list + "cooked_yomotsubi_abdomen"
                ],
                output: "../items/custom_items/black_flask.png",
                outputName: "Black Flask",
                outputLink: ""
              },
            ],
          },
          {
            id: "bonfire",
            label: "Bonfire",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/stick.png", "../items/vanilla/images/stick.png", "../items/vanilla/images/stick.png",
                  "../items/vanilla/images/stick.png", "../items/vanilla/images/flint_and_steel.png", "../items/vanilla/images/stick.png",
                  "../items/vanilla/images/stick.png", "../items/vanilla/images/campfire.png", "../items/vanilla/images/stick.png"
                ],
                names: [
                  "Stick", "Stick", "Stick",
                  "Stick", "Flint and Steel", "Stick",
                  "Stick", "Campfire", "Stick"
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/custom_items/bonfire.png",
                outputName: "Bonfire",
                outputLink: ""
              },
            ],
          },
          {
            id: "depth meter",
            label: "Depth Meter",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/cobblestone_slab.png", "../items/mob_drops/images/silkfang_silk.png", "../items/vanilla/images/cobblestone_slab.png",
                  "../items/vanilla/images/lever.png", "../items/vanilla/images/raw_iron.png", "../items/vanilla/images/lever.png",
                  "../items/vanilla/images/cobblestone.png", "../items/vanilla/images/cobblestone_slab.png", "../items/vanilla/images/cobblestone.png"
                ],
                names: [
                  "Cobblestone Slab", "Silkfang Silk", "Cobblestone Slab",
                  "Lever", "Raw Iron", "Lever",
                  "Cobblestone", "Cobblestone Slab", "Cobblestone"
                ],
                links: [
                  "", PATH.list + "silkfang_silk","",
                  "","","",
                  "","",""
                ],
                output: "../items/custom_items/depth_meter.png",
                outputName: "Depth Meter",
                outputLink: ""
              },
              {
                grid: [
                  "../items/vanilla/images/cobblestone_slab.png", "../items/mob_drops/images/kuongatari_silk.png", "../items/vanilla/images/cobblestone_slab.png",
                  "../items/vanilla/images/lever.png", "../items/vanilla/images/raw_iron.png", "../items/vanilla/images/lever.png",
                  "../items/vanilla/images/cobblestone.png", "../items/vanilla/images/cobblestone_slab.png", "../items/vanilla/images/cobblestone.png"
                ],
                names: [
                  "Cobblestone Slab", "Kuongatari Silk", "Cobblestone Slab",
                  "Lever", "Raw Iron", "Lever",
                  "Cobblestone", "Cobblestone Slab", "Cobblestone"
                ],
                links: [
                  "", PATH.list + "kuongatari_silk","",
                  "","","",
                  "","",""
                ],
                output: "../items/custom_items/depth_meter.png",
                outputName: "Depth Meter",
                outputLink: ""
              },
            ],
          },
          {
            id: "flamethrower",
            label: "Flamethrower",
            recipes: [
              {
                grid: [
                  "../items/custom_items/charcoal_sand_ingot.png", "../items/mob_drops/images/ikonia_plate.png", "../items/custom_items/flamethrower_fuel.png",
                  "../items/custom_items/flamethrower_barrel.png", "../items/mob_drops/images/himushi_core.png", "../items/custom_items/charcoal_sand_ingot.png",
                  "../items/custom_items/charcoal_sand_ingot.png", "../items/custom_items/charcoal_sand_ingot.png", "../items/custom_items/charcoal_sand_ingot.png"
                ],
                names: [
                  "Charcoal Sand Ingot", "Ikonia Plate", "Flamethrower Fuel",
                  "Flamethrower Barrel", "Himushi Core", "Charcoal Sand Ingot",
                  "Charcoal Sand Ingot", "Charcoal Sand Ingot", "Charcoal Sand Ingot"
                ],
                links: [
                  "", PATH.list + "ikonia_plate","",
                  "", PATH.list + "himushi_core","",
                  "","",""
                ],
                output: "../items/custom_items/flamethrower.png",
                outputName: "Flamethrower",
                outputLink: ""
              },
            ],
          },
          {
            id: "flamethrower barrel",
            label: "Flamethrower Barrel",
            recipes: [
              {
                grid: [
                  "../items/custom_items/charcoal_sand_ingot.png", "../items/custom_items/charcoal_sand_ingot.png", "../items/custom_items/charcoal_sand_ingot.png",
                  "../items/vanilla/images/iron_ingot.png", "../items/vanilla/images/iron_ingot.png", "../items/mob_drops/images/ikonia_plate.png",
                  "../items/custom_items/charcoal_sand_ingot.png", "../items/custom_items/charcoal_sand_ingot.png", "../items/custom_items/charcoal_sand_ingot.png"
                ],
                names: [
                  "Charcoal Sand Ingot", "Charcoal Sand Ingot", "Charcoal Sand Ingot",
                  "Iron Ingot", "Iron Ingot", "Ikonia Plate",
                  "Charcoal Sand Ingot", "Charcoal Sand Ingot", "Charcoal Sand Ingot"
                ],
                links: [
                  "","","",
                  "","", PATH.list + "ikonia_plate",
                  "","",""
                ],
                output: "../items/custom_items/flamethrower_barrel.png",
                outputName: "Flamethrower Barrel",
                outputLink: ""
              },
            ],
          },
          {
            id: "flamethrower fuel",
            label: "Flamethrower Fuel",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/iron_ingot.png", "../items/mob_drops/images/himushi_core.png", "../items/vanilla/images/iron_ingot.png",
                  "../items/mob_drops/images/hammerbeak_feather.png", "../items/mob_drops/images/hammerbeak_feather.png", "../items/mob_drops/images/hammerbeak_feather.png",
                  "../items/vanilla/images/iron_ingot.png", "../items/vanilla/images/iron_ingot.png", "../items/vanilla/images/iron_ingot.png"
                ],
                names: [
                  "Iron Ingot", "Himushi Core", "Iron Ingot",
                  "Hammerbeak Feather", "Hammerbeak Feather", "Hammerbeak Feather",
                  "Iron Ingot", "Iron Ingot", "Iron Ingot"
                ],
                links: [
                  "", PATH.list + "himushi_core","",
                  PATH.list + "hammerbeak_feather", PATH.list + "hammerbeak_feather", PATH.list + "hammerbeak_feather",
                  "","",""
                ],
                output: "../items/custom_items/flamethrower_fuel.png",
                outputName: "Flamethrower Fuel (4)",
                outputLink: ""
              },
              {
                grid: [
                  "../items/vanilla/images/iron_ingot.png", "../items/mob_drops/images/himushi_core.png", "../items/vanilla/images/iron_ingot.png",
                  "../items/mob_drops/images/onitsuchi_feather.png", "../items/mob_drops/images/onitsuchi_feather.png", "../items/mob_drops/images/onitsuchi_feather.png",
                  "../items/vanilla/images/iron_ingot.png", "../items/vanilla/images/iron_ingot.png", "../items/vanilla/images/iron_ingot.png"
                ],
                names: [
                  "Iron Ingot", "Himushi Core", "Iron Ingot",
                  "Onitsuchi Feather", "Onitsuchi Feather", "Onitsuchi Feather",
                  "Iron Ingot", "Iron Ingot", "Iron Ingot"
                ],
                links: [
                  "", PATH.list + "himushi_core","",
                  PATH.list + "onitsuchi_feather", PATH.list + "onitsuchi_feather", PATH.list + "onitsuchi_feather",
                  "","",""
                ],
                output: "../items/custom_items/flamethrower_fuel.png",
                outputName: "Flamethrower Fuel (4)",
                outputLink: ""
              },
              {
                grid: [
                  "../items/vanilla/images/iron_ingot.png", "../items/mob_drops/images/himushi_core.png", "../items/vanilla/images/iron_ingot.png",
                  "../items/mob_drops/images/cyatoria_feather.png", "../items/mob_drops/images/cyatoria_feather.png", "../items/mob_drops/images/cyatoria_feather.png",
                  "../items/vanilla/images/iron_ingot.png", "../items/vanilla/images/iron_ingot.png", "../items/vanilla/images/iron_ingot.png"
                ],
                names: [
                  "Iron Ingot", "Himushi Core", "Iron Ingot",
                  "Cyatoria Feather", "Cyatoria Feather", "Cyatoria Feather",
                  "Iron Ingot", "Iron Ingot", "Iron Ingot"
                ],
                links: [
                  "", PATH.list + "himushi_core","",
                  PATH.list + "cyatoria_feather", PATH.list + "cyatoria_feather", PATH.list + "cyatoria_feather",
                  "","",""
                ],
                output: "../items/custom_items/flamethrower_fuel.png",
                outputName: "Flamethrower Fuel (4)",
                outputLink: ""
              },
              {
                grid: [
                  "../items/vanilla/images/iron_ingot.png", "../items/mob_drops/images/himushi_core.png", "../items/vanilla/images/iron_ingot.png",
                  "../items/mob_drops/images/corpse_weeper_feather.png", "../items/mob_drops/images/corpse_weeper_feather.png", "../items/mob_drops/images/corpse_weeper_feather.png",
                  "../items/vanilla/images/iron_ingot.png", "../items/vanilla/images/iron_ingot.png", "../items/vanilla/images/iron_ingot.png"
                ],
                names: [
                  "Iron Ingot", "Himushi Core", "Iron Ingot",
                  "Corpse Weeper Feather", "Corpse Weeper Feather", "Corpse Weeper Feather",
                  "Iron Ingot", "Iron Ingot", "Iron Ingot"
                ],
                links: [
                  "", PATH.list + "himushi_core","",
                  PATH.list + "corpse_weeper_feather", PATH.list + "corpse_weeper_feather", PATH.list + "corpse_weeper_feather",
                  "","",""
                ],
                output: "../items/custom_items/flamethrower_fuel.png",
                outputName: "Flamethrower Fuel (4)",
                outputLink: ""
              },
            ],
          },
          {
            id: "grapple hook",
            label: "Grapple Hook",
            recipes: [
              {
                grid: [
                  "../items/custom_items/charcoal_sand_ingot.png", "../items/custom_items/charcoal_sand_ingot.png", "../items/custom_items/charcoal_sand_ingot.png",
                  "../items/custom_items/charcoal_sand_ingot.png", "../items/custom_items/charcoal_sand_ingot.png", "../relics/img/treble_winds.png",
                  "", "../items/custom_items/charcoal_sand_ingot.png", "../items/mob_drops/images/spikewalker_spike.png"
                ],
                names: [
                  "Charcoal Sand Ingot", "Charcoal Sand Ingot", "Charcoal Sand Ingot",
                  "Charcoal Sand Ingot", "Charcoal Sand Ingot", "Treble Winds",
                  "", "Charcoal Sand Ingot", "Spikewalker Spike"
                ],
                links: [
                  "","","",
                  "","","",
                  "","", PATH.list + "spikewalker_spike"
                ],
                output: "../items/custom_items/grapple_hook.png",
                outputName: "Grapple Hook",
                outputLink: ""
              },
            ],
          },
          {
            id: "haste paste",
            label: "Haste Paste",
            recipes: [
              {
                grid: [
                  "../items/mob_drops/images/kagi_tachikiri_pincer.png", "../items/mob_drops/images/squidfly_brain_raw.png", "../items/mob_drops/images/sakuranbo_dust.png",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Kagi Tachikiri Pincer", "Squidfly Brain", "Sakuranbo Dust",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  PATH.list + "kagi_tachikiri_pincer", PATH.list + "squidfly_brain", PATH.list + "sakuranbo_dust",
                  "","","",
                  "","",""
                ],
                output: "../items/custom_items/haste_paste.png",
                outputName: "Haste Paste (3)",
                outputLink: ""
              },
              {
                grid: [
                  "../items/mob_drops/images/kagi_tachikiri_pincer.png", "../items/mob_drops/images/squidfly_brain_cooked.png", "../items/mob_drops/images/sakuranbo_dust.png",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Kagi Tachikiri Pincer", "Cooked Squidfly Brain", "Sakuranbo Dust",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  PATH.list + "kagi_tachikiri_pincer", PATH.list + "cooked_squidfly_brain", PATH.list + "sakuranbo_dust",
                  "","","",
                  "","",""
                ],
                output: "../items/custom_items/haste_paste.png",
                outputName: "Haste Paste (3)",
                outputLink: ""
              },
            ],
          },
          {
            id: "shrimple bandage",
            label: "Simple Bandage",
            recipes: [
              {
                grid: [
                  "", "../items/vanilla/images/paper.png", "",
                  "../items/vanilla/images/sweet_berries.png", "../items/mob_drops/images/plant_matter.png", "../items/mob_drops/images/mantoyer_horns.png",
                  "", "../items/vanilla/images/paper.png", ""
                ],
                names: [
                  "", "Paper", "",
                  "Sweet Berries", "Plant Matter", "Man-toyer Horns",
                  "", "Paper", ""
                ],
                links: [
                  "","","",
                  "", PATH.list + "plant_matter", PATH.list + "man_toyer_horns",
                  "","",""
                ],
                output: "../items/custom_items/simple_bandage.png",
                outputName: "Simple Bandage (2)",
                outputLink: ""
              },
              {
                grid: [
                  "", "../items/vanilla/images/paper.png", "",
                  "../items/vanilla/images/sweet_berries.png", "../items/mob_drops/images/plant_matter.png", "../items/mob_drops/images/chimokami_fang.png",
                  "", "../items/vanilla/images/paper.png", ""
                ],
                names: [
                  "", "Paper", "",
                  "Sweet Berries", "Plant Matter", "Chimokami Fang",
                  "", "Paper", ""
                ],
                links: [
                  "","","",
                  "", PATH.list + "plant_matter", PATH.list + "chimokami_fang",
                  "","",""
                ],
                output: "../items/custom_items/simple_bandage.png",
                outputName: "Simple Bandage (2)",
                outputLink: ""
              },
              {
                grid: [
                  "", "../items/vanilla/images/paper.png", "",
                  "../items/vanilla/images/sweet_berries.png", "../items/mob_drops/images/plant_matter.png", "../items/mob_drops/images/yomotsubi_abdomen_raw.png",
                  "", "../items/vanilla/images/paper.png", ""
                ],
                names: [
                  "", "Paper", "",
                  "Sweet Berries", "Plant Matter", "Yomotsubi Abdomen",
                  "", "Paper", ""
                ],
                links: [
                  "","","",
                  "", PATH.list + "plant_matter", PATH.list + "yomotsubi_abdomen",
                  "","",""
                ],
                output: "../items/custom_items/simple_bandage.png",
                outputName: "Simple Bandage (2)",
                outputLink: ""
              },
              {
                grid: [
                  "", "../items/vanilla/images/paper.png", "",
                  "../items/vanilla/images/sweet_berries.png", "../items/mob_drops/images/plant_matter.png", "../items/mob_drops/images/yomotsubi_abdomen_cooked.png",
                  "", "../items/vanilla/images/paper.png", ""
                ],
                names: [
                  "", "Paper", "",
                  "Sweet Berries", "Plant Matter", "Cooked Yomotsubi Abdomen",
                  "", "Paper", ""
                ],
                links: [
                  "","","",
                  "", PATH.list + "plant_matter", PATH.list + "cooked_yomotsubi_abdomen",
                  "","",""
                ],
                output: "../items/custom_items/simple_bandage.png",
                outputName: "Simple Bandage (2)",
                outputLink: ""
              },
            ],
          },
          {
            id: "demonfish on a stick",
            label: "Demonfish on a Stick",
            recipes: [
              {
                grid: [
                  "../items/mob_drops/images/raw_demonfish.png", "../items/vanilla/images/fishing_rod.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Raw Demonfish", "Fishing Rod", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  PATH.list + "raw_demonfish","","",
                  "","","",
                  "","",""
                ],
                output: "../items/custom_items/demonfish_on_a_stick.png",
                outputName: "Demonfish on a Stick",
                outputLink: ""
              },
            ],
          },
          {
            id: "tesuchi scale on a stick",
            label: "Tesuchi Scale on a Stick",
            recipes: [
              {
                grid: [
                  "../items/mob_drops/images/tesuchi_scales.png", "../items/vanilla/images/fishing_rod.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Tesuchi Scales", "Fishing Rod", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  PATH.list + "tesuchi_scales","","",
                  "","","",
                  "","",""
                ],
                output: "../items/custom_items/tesuchi_scale_on_a_stick.png",
                outputName: "Tesuchi Scale on a Stick",
                outputLink: ""
              },
            ],
          },
          {
            id: "knife",
            label: "Knife",
            recipes: [
              {
                grid: [
                  "../items/vanilla/images/stick.png", "../items/vanilla/images/iron_ingot.png", "",
                  "", "", "",
                  "", "", ""
                ],
                names: [
                  "Stick", "Iron Ingot", "",
                  "", "", "",
                  "", "", ""
                ],
                links: [
                  "","","",
                  "","","",
                  "","",""
                ],
                output: "../items/custom_items/knife.png",
                outputName: "Knife (8)",
                outputLink: ""
              },
            ],
          },
        ],
      },
    ],
  },
];

export const selectedDefault = "black_wool";
