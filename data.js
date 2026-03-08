// Database of notable women who achieved milestones
const WOMEN_DATABASE = [
  {
    id: 1,
    name: "Kalpana Chawla",
    field: "Space & Aviation",
    country: "India / USA",
    achievements: "First woman of Indian origin in space; NASA astronaut; flew on Space Shuttle Columbia",
    bio: "Born in Karnal, India. Became the first Indian-born woman in space in 1997. Tragically lost in the Columbia disaster in 2003.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Kalpana_Chawla%2C_NASA_photo_portrait_in_orange_suit.jpg/440px-Kalpana_Chawla%2C_NASA_photo_portrait_in_orange_suit.jpg",
    year: "1962-2003"
  },
  {
    id: 2,
    name: "Marie Curie",
    field: "Science",
    country: "Poland / France",
    achievements: "First woman to win a Nobel Prize; only person to win Nobel in two sciences (Physics & Chemistry); discovered radium and polonium",
    bio: "Pioneering physicist and chemist. First female professor at the University of Paris. Her research on radioactivity revolutionized science.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Marie_Curie_c._1920s.jpg/440px-Marie_Curie_c._1920s.jpg",
    year: "1867-1934"
  },
  {
    id: 3,
    name: "Malala Yousafzai",
    field: "Education & Activism",
    country: "Pakistan",
    achievements: "Youngest Nobel Peace Prize laureate; advocate for girls' education; survived assassination attempt",
    bio: "Shot by the Taliban at 15 for advocating girls' education. Became a global symbol of courage and the right to learn.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Malala_Yousafzai_in_2015.jpg/440px-Malala_Yousafzai_in_2015.jpg",
    year: "1997-present"
  },
  {
    id: 4,
    name: "Rosa Parks",
    field: "Civil Rights",
    country: "USA",
    achievements: "Mother of the Civil Rights Movement; refused to give up her bus seat; sparked Montgomery Bus Boycott",
    bio: "Her act of defiance in 1955 became a catalyst for the American civil rights movement and the end of segregation.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Rosaparks.jpg/440px-Rosaparks.jpg",
    year: "1913-2005"
  },
  {
    id: 5,
    name: "Amelia Earhart",
    field: "Aviation",
    country: "USA",
    achievements: "First woman to fly solo across the Atlantic; aviation pioneer; set multiple flight records",
    bio: "Broke barriers in aviation and inspired generations. Disappeared during a round-the-world flight in 1937.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Amelia_Earhart_-_GPN-2000-001209.jpg/440px-Amelia_Earhart_-_GPN-2000-001209.jpg",
    year: "1897-1937"
  },
  {
    id: 6,
    name: "Ada Lovelace",
    field: "Computing",
    country: "United Kingdom",
    achievements: "First computer programmer; wrote the first algorithm for Charles Babbage's Analytical Engine",
    bio: "Mathematician who foresaw that machines could do more than calculation. Considered the world's first programmer.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Ada_Lovelace_portrait.jpg/440px-Ada_Lovelace_portrait.jpg",
    year: "1815-1852"
  },
  {
    id: 7,
    name: "Katherine Johnson",
    field: "Mathematics & Space",
    country: "USA",
    achievements: "NASA mathematician; calculated trajectories for Apollo 11 moon landing; Hidden Figures icon",
    bio: "Her calculations were critical to the success of the first American spaceflights. Overcame racial and gender barriers.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Katherine_Johnson_1983.jpg/440px-Katherine_Johnson_1983.jpg",
    year: "1918-2020"
  },
  {
    id: 8,
    name: "Ruth Bader Ginsburg",
    field: "Law & Justice",
    country: "USA",
    achievements: "Second woman on the US Supreme Court; champion of gender equality and women's rights",
    bio: "Notorious RBG. Fought tirelessly for equal rights. Served on the Supreme Court for 27 years.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/76/Ruth_Bader_Ginsburg%2C_2016.jpg/440px-Ruth_Bader_Ginsburg%2C_2016.jpg",
    year: "1933-2020"
  },
  {
    id: 9,
    name: "Indira Gandhi",
    field: "Politics",
    country: "India",
    achievements: "India's first female Prime Minister (1966–1977, 1980–1984); dominated Indian politics for decades",
    bio: "Served as Prime Minister for 15 years. One of the most powerful women in 20th-century politics.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Indira_Gandhi_1977.jpg/440px-Indira_Gandhi_1977.jpg",
    year: "1917-1984"
  },
  {
    id: 21,
    name: "Savitribai Phule",
    field: "Education & Social Reform",
    country: "India",
    achievements: "India's first female teacher; pioneer of women's education in the 19th century; fought caste and gender barriers",
    bio: "Co-founded the first school for girls in India in 1848. Dedicated her life to educating marginalized communities.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Savitribai_Phule.jpg/440px-Savitribai_Phule.jpg",
    year: "1831-1897"
  },
  {
    id: 22,
    name: "Anandi Gopal Joshi",
    field: "Medicine",
    country: "India",
    achievements: "First Indian woman to study Western medicine in the United States; earned her degree in 1886",
    bio: "Graduated from the Woman's Medical College of Pennsylvania. Paved the way for Indian women in medicine despite ill health.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Anandibai_Joshi.jpg/440px-Anandibai_Joshi.jpg",
    year: "1865-1887"
  },
  {
    id: 23,
    name: "Kiran Bedi",
    field: "Civil Services",
    country: "India",
    achievements: "First female Indian Police Service (IPS) officer; broke into a male-dominated field in 1972",
    bio: "Served as police officer for 35 years. Reformed Tihar Jail and became a global advocate for prison reform.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Kiran_Bedi_in_2017.jpg/440px-Kiran_Bedi_in_2017.jpg",
    year: "1949-present"
  },
  {
    id: 24,
    name: "Bachendri Pal",
    field: "Mountaineering",
    country: "India",
    achievements: "First Indian woman to reach the summit of Mount Everest in 1984",
    bio: "Conquered Everest at 29. Led the first all-women expedition to Everest in 1993. Continues to inspire climbers.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Bachendri_Pal.jpg/440px-Bachendri_Pal.jpg",
    year: "1954-present"
  },
  {
    id: 25,
    name: "Tessy Thomas",
    field: "Defense & Science",
    country: "India",
    achievements: "Known as the 'Missile Woman of India'; first woman scientist to lead a missile project (Agni-IV & V) at DRDO",
    bio: "Director General of Aeronautical Systems at DRDO. Played a key role in India's ballistic missile program.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Tessy_Thomas_2018.jpg/440px-Tessy_Thomas_2018.jpg",
    year: "1963-present"
  },
  {
    id: 26,
    name: "Mithali Raj",
    field: "Sports - Cricket",
    country: "India",
    achievements: "Former captain and highest run-scorer in women's international cricket; led India for over two decades",
    bio: "Scored over 10,000 runs in international cricket. Transformed women's cricket in India into a mainstream sport.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Mithali_Raj_2017.jpg/440px-Mithali_Raj_2017.jpg",
    year: "1982-present"
  },
  {
    id: 27,
    name: "Karnam Malleswari",
    field: "Sports - Weightlifting",
    country: "India",
    achievements: "First Indian woman to win an Olympic medal; secured bronze in weightlifting at Sydney 2000",
    bio: "Broke India's Olympic medal drought for women. Won medals at World Championships and Asian Games.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Karnam_Malleswari.jpg/440px-Karnam_Malleswari.jpg",
    year: "1975-present"
  },
  {
    id: 10,
    name: "Mother Teresa",
    field: "Humanitarian",
    country: "India (born in North Macedonia)",
    achievements: "Nobel Peace Prize; founded Missionaries of Charity; served the poor in Kolkata",
    bio: "Devoted her life to caring for the sick and destitute. Canonized as Saint Teresa of Calcutta in 2016.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/Mother_Teresa.jpg/440px-Mother_Teresa.jpg",
    year: "1910-1997"
  },
  {
    id: 11,
    name: "Jane Goodall",
    field: "Science & Conservation",
    country: "United Kingdom",
    achievements: "Pioneering primatologist; revolutionized understanding of chimpanzees; UN Messenger of Peace",
    bio: "Spent 60+ years studying chimpanzees in Tanzania. Transformed our understanding of the natural world.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Jane_Goodall_%2836354801922%29.jpg/440px-Jane_Goodall_%2836354801922%29.jpg",
    year: "1934-present"
  },
  {
    id: 12,
    name: "Frida Kahlo",
    field: "Art",
    country: "Mexico",
    achievements: "Iconic painter; symbol of resilience; pioneered self-portraiture and surrealism",
    bio: "Overcame polio and a devastating accident to become one of the most celebrated artists of the 20th century.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Frida_Kahlo%2C_by_Guillermo_Kahlo.jpg/440px-Frida_Kahlo%2C_by_Guillermo_Kahlo.jpg",
    year: "1907-1954"
  },
  {
    id: 13,
    name: "Wangari Maathai",
    field: "Environment & Activism",
    country: "Kenya",
    achievements: "First African woman Nobel Peace Prize; founded Green Belt Movement; planted 50+ million trees",
    bio: "Environmentalist and political activist. Fought for democracy and environmental conservation in Kenya.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/Wangari_Maathai.jpg/440px-Wangari_Maathai.jpg",
    year: "1940-2011"
  },
  {
    id: 14,
    name: "Serena Williams",
    field: "Sports",
    country: "USA",
    achievements: "23 Grand Slam singles titles; considered greatest tennis player of all time",
    bio: "Dominant force in tennis for over two decades. Advocate for equality, motherhood, and women's empowerment.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Serena_Williams_at_the_2016_US_Open.jpg/440px-Serena_Williams_at_the_2016_US_Open.jpg",
    year: "1981-present"
  },
  {
    id: 15,
    name: "Maya Angelou",
    field: "Literature & Activism",
    country: "USA",
    achievements: "Pulitzer Prize nominee; civil rights activist; author of 'I Know Why the Caged Bird Sings'",
    bio: "Poet, memoirist, and civil rights activist. Her works explored themes of identity, family, and racism.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Angelou_at_Clinton_inauguration_%28cropped_2%29.jpg/440px-Angelou_at_Clinton_inauguration_%28cropped_2%29.jpg",
    year: "1928-2014"
  },
  {
    id: 16,
    name: "Benazir Bhutto",
    field: "Politics",
    country: "Pakistan",
    achievements: "First female Prime Minister of a Muslim-majority nation; led Pakistan twice",
    bio: "Broke barriers in Islamic world politics. Assassinated in 2007 while campaigning for democracy.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Benazir_Bhutto.jpg/440px-Benazir_Bhutto.jpg",
    year: "1953-2007"
  },
  {
    id: 17,
    name: "Valentina Tereshkova",
    field: "Space",
    country: "Russia",
    achievements: "First woman in space; solo mission in Vostok 6 (1963)",
    bio: "Cosmonaut who orbited Earth 48 times. Paved the way for women in space exploration.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Valentina_Tereshkova_%281963%29.jpg/440px-Valentina_Tereshkova_%281963%29.jpg",
    year: "1937-present"
  },
  {
    id: 18,
    name: "Oprah Winfrey",
    field: "Media & Philanthropy",
    country: "USA",
    achievements: "First black female billionaire; media mogul; philanthropist; cultural icon",
    bio: "Transformed daytime television. Built an empire while championing education and empowerment.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Oprah_in_2014.jpg/440px-Oprah_in_2014.jpg",
    year: "1954-present"
  },
  {
    id: 19,
    name: "Emmeline Pankhurst",
    field: "Activism",
    country: "United Kingdom",
    achievements: "Led British suffragette movement; fought for women's right to vote",
    bio: "Founded the Women's Social and Political Union. Her activism led to British women gaining the vote in 1918.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Emmeline_Pankhurst2.jpg/440px-Emmeline_Pankhurst2.jpg",
    year: "1858-1928"
  },
  {
    id: 20,
    name: "Florence Nightingale",
    field: "Healthcare",
    country: "United Kingdom",
    achievements: "Founder of modern nursing; revolutionized hospital sanitation; 'Lady with the Lamp'",
    bio: "Pioneered professional nursing during the Crimean War. Established nursing as a respected profession.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Florence_Nightingale_%28H_Hering_portrait%2C_1858%29.jpg/440px-Florence_Nightingale_%28H_Hering_portrait%2C_1858%29.jpg",
    year: "1820-1910"
  }
];
