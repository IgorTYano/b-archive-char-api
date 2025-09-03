interface StudentModel {
  id: number;
  name: string;
  rarity: number;
  school: string;
  type_attack: "Explosive" | "Piercing" | "Mystic" | "Sonic";
  type_armor: "Light" | "Heavy" | "Special" | "Elastic";
  class: "Striker" | "Special";
  affinity_urban: string;
  affinity_outdoors: string;
  affinity_indoors: string;
}

export default StudentModel;