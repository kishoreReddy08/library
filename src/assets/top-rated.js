import hunger_games from "../assets/Hunger_Games.jpg";
import dune from '../assets/Dune.jpg';
import george_orwell from '../assets/1984.jpg';
import court_of_mist_and_fury from '../assets/A Court of Mist and Fury.jpg';
import a_man_called_ove from '../assets/A Man Called Ove.jpg';
import crooked_kingdom from '../assets/Crooked Kingdom.jpg';
import fourth_wing from '../assets/Fourth Wing.jpg'
import hamlet from '../assets/Hamlet.jpeg';
import deathly_hallows from '../assets/Harry Potter and the Deathly Hallows.jpg';
import goblet_of_fire from '../assets/Harry Potter and the Goblet of Fire.jpg';
import philosopher_stone from "../assets/Harry Potter and the Philosopher's Stone.jpg";
import mahabharata from '../assets/Mahabharata.jpg';
import outlander from '../assets/Outlander.jpg';
import pride_and_prejudice from '../assets/Pride and Prejudice.jpg';
import ramayana from '../assets/Ramayana.jpg';
import storm_of_swords from '../assets/Storm of Swords.jpg';
import lord_of_the_rings from '../assets/The Lord of The Rings.jpg';
import the_nightingale from '../assets//The Nightingale.jpg';
import odyssey from '../assets/The Odyssey.jpg';
import return_of_the_king from '../assets/The Return of the King.jpg';
import stranger from '../assets/The Stranger.jpg';
import way_of_kings from '../assets/The Way of Kings.jpg';
import to_kill_a_mockingbird from '../assets//To Kill a Mockingbird.jpg';
import words_of_radiance from '../assets/Words of Radiance.jpg';
import six_of_crows from '../assets/Six of Crows.jpg';
import alchemist from '../assets/The Alchemist.jpg';
import amma_diary from '../assets/Amma Diary lo.jpg';

// console.log(deathly_hallows);

const books = [
    {
        id:0,
        title: 'The Hunger Games',
        author: 'Suzanne Collins',
        rating: 4.35,
        genre:[ 'Dystopia', "Fantasy", "Science Fiction", "Romance", "Adventure","Young Adult"],
        image: hunger_games,
        description:`Winning means fame and fortune. Losing means certain death. The Hunger Games have begun. . . . \nIn the ruins of a place once known as North America lies the nation of Panem, a shining Capitol surrounded by twelve outlying districts. The Capitol is harsh and cruel and keeps the districts in line by forcing them all to send one boy and one girl between the ages of twelve and eighteen to participate in the annual Hunger Games, a fight to the death on live TV.\nSixteen-year-old Katniss Everdeen regards it as a death sentence when she steps forward to take her sister's place in the Games. But Katniss has been close to dead before-and survival, for her, is second nature. Without really meaning to, she becomes a contender. But if she is to win, she will have to start making choices that weigh survival against humanity and life against love.`
    },
    {
        id:1,
        title: 'Dune',
        author: 'Frank Herbert',
        rating: 4.28,
        genre:['Science Fiction', "Fantasy", "Classics"],
        image: dune,
        description:"Set on the desert planet Arrakis, Dune is the story of the boy Paul Atreides, heir to a noble family tasked with ruling an inhospitable world where the only thing of value is the “spice” melange, a drug capable of extending life and enhancing consciousness. Coveted across the known universe, melange is a prize worth killing for...\nWhen House Atreides is betrayed, the destruction of Paul’s family will set the boy on a journey toward a destiny greater than he could ever have imagined. And as he evolves into the mysterious man known as Muad’Dib, he will bring to fruition humankind’s most ancient and unattainable dream."
    },
    {
        id:2,
        title: 'To Kill a Mockingbird',
        author: "Harper Lee",
        rating:4.46,
        genre:['Classics','Historical', 'Fction', 'School', 'Young Adult','Literature'],
        image: to_kill_a_mockingbird,
        description:'One of the best-loved stories of all time, To Kill a Mockingbird has been translated into more than forty languages, sold more than forty million copies worldwide, served as the basis for an enormously popular motion picture, and was voted one of the best novels of the twentieth century by librarians across the country. A gripping, heart-wrenching, and wholly remarkable coming-of-age tale in a South poisoned by virulent prejudice, it views a world of great beauty and savage iniquities through the eyes of a young girl, as her father — a crusading local lawyer — risks everything to defend a black man unjustly accused of a terrible crime.'
    },
    {
        id:3,
        title: "Harry Potter and the Philosopher’s Stone",
        author: 'J.K. Rowling',
        rating:4.47,
        genre:['Fantasy', 'Fiction','Young Adult','Magic'],
        image: philosopher_stone,
        description:"Turning the envelope over, his hand trembling, Harry saw a purple wax seal bearing a coat of arms; a lion, an eagle, a badger and a snake surrounding a large letter 'H'.Harry Potter has never even heard of Hogwarts when the letters start dropping on the doormat at number four, Privet Drive. Addressed in green ink on yellowish parchment with a purple seal, they are swiftly confiscated by his grisly aunt and uncle. Then, on Harry's eleventh birthday, a great beetle-eyed giant of a man called Rubeus Hagrid bursts in with some astonishing news: Harry Potter is a wizard, and he has a place at Hogwarts School of Witchcraft and Wizardry. An incredible adventure is about to begin!",
    },
    {
        id:4,
        title: "A Storm of Swords",
        author: "George R.R. Martin",
        rating:4.55,
        genre:["Epic", "Fantasy", "Fiction"],
        image: storm_of_swords,
        description:`Of the five contenders for power, one is dead, another in disfavor, and still the wars rage as alliances are made and broken. Joffrey sits on the Iron Throne, the uneasy ruler of the Seven Kingdoms. His most bitter rival, Lord Stannis, stands defeated and disgraced, victim of the sorceress who holds him in her thrall. Young Robb still rules the North from the fortress of Riverrun. Meanwhile, making her way across a blood-drenched continent is the exiled queen, Daenerys, mistress of the only three dragons still left in the world. And as opposing forces manoeuver for the final showdown, an army of barbaric wildlings arrives from the outermost limits of civilization, accompanied by a horde of mythical Others—a supernatural army of the living dead whose animated corpses are unstoppable. As the future of the land hangs in the balance, no one will rest until the Seven Kingdoms have exploded in a veritable storm of swords...`
    },
    {
        id:5,
        title: "The Lord of The Rings",
        author: "J.R.R. Tolkien",
        rating:4.54,
        genre:["Fantasy","Classics","Adventure","Fiction"],
        image: lord_of_the_rings,
        description:`In ancient times the Rings of Power were crafted by the Elven-smiths, and Sauron, the Dark Lord, forged the One Ring, filling it with his own power so that he could rule all others. But the One Ring was taken from him, and though he sought it throughout Middle-earth, it remained lost to him. After many ages it fell by chance into the hands of the hobbit Bilbo Baggins.\nFrom Sauron's fastness in the Dark Tower of Mordor, his power spread far and wide. Sauron gathered all the Great Rings to him, but always he searched for the One Ring that would complete his dominion.\nWhen Bilbo reached his eleventy-first birthday he disappeared, bequeathing to his young cousin Frodo the Ruling Ring and a perilous quest: to journey across Middle-earth, deep into the shadow of the Dark Lord, and destroy the Ring by casting it into the Cracks of Doom.\nThe Lord of the Rings tells of the great quest undertaken by Frodo and the Fellowship of the Ring: Gandalf the Wizard; the hobbits Merry, Pippin, and Sam; Gimli the Dwarf; Legolas the Elf; Boromir of Gondor; and a tall, mysterious stranger called Strider.`
    },
    {
        id:6,
        title:"Six of Crows" ,
        author: "Leigh Bardugo",
        rating:4.46,
        genre:["Fantasy", "Young Adult", "Fiction","Romance","Adventure","LGBT"],
        image: six_of_crows,
        description:`Ketterdam: a bustling hub of international trade where anything can be had for the right price—and no one knows that better than criminal prodigy Kaz Brekker. Kaz is offered a chance at a deadly heist that could make him rich beyond his wildest dreams. But he can’t pull it off alone...\nA convict with a thirst for revenge\nA sharpshooter who can’t walk away from a wager\nA runaway with a privileged past\nA spy known as the Wraith\nA Heartrender using her magic to survive the slums\nA thief with a gift for unlikely escapes\nSix dangerous outcasts. One impossible heist. Kaz’s crew is the only thing that might stand between the world and destruction—if they don’t kill each other first.`
    },
    {
        id:7,
        title: "The Alchemist",
        author: "Paulo Coelho",
        rating:3.92,
        genre:["Fiction","Classics","Self Help","Philosophy"],
        image: alchemist,
        description:`Combining magic, mysticism, wisdom, and wonder into an inspiring tale of self-discovery, The Alchemist has become a modern classic, selling millions of copies around the world and transforming the lives of countless readers across generations.\nPaulo Coelho's masterpiece tells the mystical story of Santiago, an Andalusian shepherd boy who yearns to travel in search of a worldly treasure. His quest will lead him to riches far different—and far more satisfying—than he ever imagined. Santiago's journey teaches us about the essential wisdom of listening to our hearts, recognizing opportunity and learning to read the omens strewn along life's path, and, most importantly, following our dreams.`
    },
    {
        id:8,
        title:"The Nightlingale" ,
        author: "Kristin Hannah",
        rating:6.64,
        genre:["Historical", "Fiction", "War", "Romance"],
        image: the_nightingale,
        description:"In the quiet village of Carriveau, Vianne Mauriac says goodbye to her husband, Antoine, as he heads for the Front. She doesn't believe that the Nazis will invade France…but invade they do, in droves of marching soldiers, in caravans of trucks and tanks, in planes that fill the skies and drop bombs upon the innocent. When a German captain requisitions Vianne's home, she and her daughter must live with the enemy or lose everything. Without food or money or hope, as danger escalates all around them, she is forced to make one impossible choice after another to keep her family alive. \nVianne's sister, Isabelle, is a rebellious eighteen-year-old, searching for purpose with all the reckless passion of youth. While thousands of Parisians march into the unknown terrors of war, she meets Gäetan, a partisan who believes the French can fight the Nazis from within France, and she falls in love as only the young can…completely. But when he betrays her, Isabelle joins the Resistance and never looks back, risking her life time and again to save others.\n With courage, grace, and powerful insight, bestselling author Kristin Hannah captures the epic panorama of World War II and illuminates an intimate part of history seldom seen: the women's war. The Nightingale tells the stories of two sisters, separated by years and experience, by ideals, passion and circumstance, each embarking on her own dangerous path toward survival, love, and freedom in German-occupied, war-torn France―a heartbreakingly beautiful novel that celebrates the resilience of the human spirit and the durability of women. It is a novel for everyone, a novel for a lifetime."
    },
    {
        id:9,
        title: "A Man Called Ove",
        author: "Fredrick Backman",
        rating:4.38,
        genre:["Humor","Adult","Contemporary"],
        image: a_man_called_ove,
        description:"Meet Ove. He's a curmudgeon, the kind of man who points at people he dislikes as if they were burglars caught outside his bedroom window. He has staunch principles, strict routines, and a short fuse. People call him the bitter neighbor from hell, but must Ove be bitter just because he doesn't walk around with a smile plastered to his face all the time?\nBehind the cranky exterior there is a story and a sadness. So when one November morning a chatty young couple with two chatty young daughters move in next door and accidentally flatten Ove's mailbox, it is the lead-in to a comical and heartwarming tale of unkempt cats, unexpected friendship, and the ancient art of backing up a U-Haul. All of which will change one cranky old man and a local residents' association to their very foundations."
    },
    {
        id:10,
        title: "The Way of Kings",
        author: "Brandon Sanderson",
        rating:4.67,
        genre:["Epic", "Fiction", "Fantasy" ,"Magic"],
        description: "Roshar is a world of stone and storms. Uncanny tempests of incredible power sweep across the rocky terrain so frequently that they have shaped ecology and civilization alike. Animals hide in shells, trees pull in branches, and grass retracts into the soilless ground. Cities are built only where the topography offers shelter.\nIt has been centuries since the fall of the ten consecrated orders known as the Knights Radiant, but their Shardblades and Shardplate remain: mystical swords and suits of armor that transform ordinary men into near-invincible warriors. Men trade kingdoms for Shardblades. Wars were fought for them, and won by them.\nOne such war rages on a ruined landscape called the Shattered Plains. There, Kaladin, who traded his medical apprenticeship for a spear to protect his little brother, has been reduced to slavery. In a war that makes no sense, where ten armies fight separately against a single foe, he struggles to save his men and to fathom the leaders who consider them expendable.\nBrightlord Dalinar Kholin commands one of those other armies. Like his brother, the late king, he is fascinated by an ancient text called The Way of Kings. Troubled by over-powering visions of ancient times and the Knights Radiant, he has begun to doubt his own sanity.\nAcross the ocean, an untried young woman named Shallan seeks to train under an eminent scholar and notorious heretic, Dalinar's niece, Jasnah. Though she genuinely loves learning, Shallan's motives are less than pure. As she plans a daring theft, her research for Jasnah hints at secrets of the Knights Radiant and the true cause of the war.\nThe result of over ten years of planning, writing, and world-building, The Way of Kings is but the opening movement of the Stormlight Archive, a bold masterpiece in the making.\nSpeak again the ancient oaths:\nLife before death.\nStrength before weakness.\nJourney before Destination.\nand return to men the Shards they once bore.\nThe Knights Radiant must stand again.",
        image:way_of_kings
    }    ,
    {
        id:11,
        title: "Harry Potter and the Goblet of Fire",
        author: "J.K. Rowling",
        rating:4.57,
        genre:['Fantasy', 'Fiction','Young Adult','Magic'],
        image: goblet_of_fire,
        description:"Lord Voldemort, the dark wizard responsible for the deaths of Harry's parents, is growing stronger. At the Quidditch World Cup, Voldemort's signature Dark Mark appears in the sky over the stadium, causing pandemonium. The lightning-bolt-shaped scar on Harry's forehead is sporadically causing him agonizing pain, and he is also hearing disturbing voices. Harry realizes that all this is the result of a strong connection between himself and the Dark Lord, one that is putting him in grave danger. Back at Hogwarts, the students are getting ready for the upcoming Triwizard Tournament. Witches and wizards from two other schools are coming to Hogwarts for the year to compete in a series of grueling contests. The tournament is open only to students age 17 and above, but when someone secretly enters Harry's name, he is forced to compete. How can a 14-year-old possibly pass tests that might be fatal to an advanced wizard? And with the threat of Lord Voldemort looming, will he be able to focus on the tournament at all? For Harry, his friends, and everyone in the Wizarding world, the stakes are about to become much higher. This fourth installment, with a heart-pounding and emotional climax, serves as a turning point in the series, for the reader and for Harry himself."
    },
    {
        id:12,
        title: "Hamlet",
        author: "William Shakespeare",
        rating:4.03,
        genre:["Classics","Plays","Fiction","Drama"],
        image: hamlet,
        description:"Among Shakespeare's plays, Hamlet is considered by many his masterpiece. Among actors, the role of Hamlet, Prince of Denmark, is considered the jewel in the crown of a triumphant theatrical career. Now Kenneth Branagh plays the leading role and co-directs a brillant ensemble performance. Three generations of legendary leading actors, many of whom first assembled for the Oscar-winning film Henry V, gather here to perform the rarely heard complete version of the play. This clear, subtly nuanced, stunning dramatization, presented by The Renaissance Theatre Company in association with Bbc Broadcasting, features such luminaries as Sir John Gielgud, Derek Jacobi, Emma Thompson and Christopher Ravenscroft. It combines a full cast with stirring music and sound effects to bring this magnificent Shakespearen classic vividly to life. Revealing new riches with each listening, this production of Hamlet is an invaluable aid for students, teachers and all true lovers of Shakespeare - a recording to be treasured for decades to come."
    },
    {
        id:13,
        title: "Outlander",
        author: "Diana Gaabaldon",
        rating:4.26,
        genre:["Historical", "Fiction","Science Fiction","Romance","Fantasy"],
        image: outlander,
        description:"The year is 1945. Claire Randall, a former combat nurse, is just back from the war and reunited with her husband on a second honeymoon when she walks through a standing stone in one of the ancient circles that dot the British Isles. Suddenly she is a Sassenach—an “outlander”—in a Scotland torn by war and raiding border clans in the year of Our Lord...1743.\nHurled back in time by forces she cannot understand, Claire is catapulted into the intrigues of lairds and spies that may threaten her life, and shatter her heart. For here James Fraser, a gallant young Scots warrior, shows her a love so absolute that Claire becomes a woman torn between fidelity and desire—and between two vastly different men in two irreconcilable lives."
    },
    {
        id:14,
        title: "Pride and Prejudice",
        author: "Jane Austen",
        rating:4.29,
        genre:['Classics', 'Romance', "Historical", "Fiction", "Literature"],
        image: pride_and_prejudice,
        description:`Since its immediate success in 1813, Pride and Prejudice has remained one of the most popular novels in the English language. Jane Austen called this brilliant work "her own darling child" and its vivacious heroine, Elizabeth Bennet, "as delightful a creature as ever appeared in print." The romantic clash between the opinionated Elizabeth and her proud beau, Mr. Darcy, is a splendid performance of civilized sparring. And Jane Austen's radiant wit sparkles as her characters dance a delicate quadrille of flirtation and intrigue, making this book the most superb comedy of manners of Regency England.`
    },
    {
        id:15,
        title: "1984",
        author: "George Orwell",
        rating:4.20,
        genre:["Classics", "Science Fiction","Dystopia","Politics","Literature"],
        image: george_orwell,
        description:"Among the seminal texts of the 20th century, Nineteen Eighty-Four is a rare work that grows more haunting as its futuristic purgatory becomes more real. Published in 1949, the book offers political satirist George Orwell's nightmarish vision of a totalitarian, bureaucratic world and one poor stiff's attempt to find individuality. The brilliance of the novel is Orwell's prescience of modern life—the ubiquity of television, the distortion of the language—and his ability to construct such a thorough version of hell. Required reading for students since it was published, it ranks among the most terrifying novels ever written."
    },
    {
        id:16,
        title: "The Odyssey",
        author: "Homer",
        rating:3.83,
        genre:["Classics", "Mythology","Fantasy","Fiction","Literature","Poetry"],
        image: odyssey,
        description:`Sing to me of the man, Muse, the man of twists and turns\ndriven time and again off course, once he had plundered the hallowed heights of Troy.\nSo begins Robert Fagles' magnificent translation of the Odyssey.\nIf the Iliad is the world's greatest war epic, then the Odyssey is literature's grandest evocation of everyman's journey though life. Odysseus' reliance on his wit and wiliness for survival in his encounters with divine and natural forces, during his ten-year voyage home to Ithaca after the Trojan War, is at once a timeless human story and an individual test of moral endurance.\nIn the myths and legends that are retold here, Fagles has captured the energy and poetry of Homer's original in a bold, contemporary idiom, and given us an Odyssey to read aloud, to savor, and to treasure for its sheer lyrical mastery.\nRenowned classicist Bernard Knox's superb Introduction and textual commentary provide new insights and background information for the general reader and scholar alike, intensifying the strength of Fagles' translation.\nThis is an Odyssey to delight both the classicist and the public at large, and to captivate a new generation of Homer's students.\n--\nRobert Fagles, winner of the PEN/Ralph Manheim Medal for Translation and a 1996 Academy Award in Literature from the American Academy of Arts and Letters, presents us with Homer's best-loved and most accessible poem in a stunning new modern-verse translation.`,
    },
    {
        id:17,
        title: "The Stranger",
        author: "Albert Camus",
        rating:4.03,
        genre:["Classics", "Fiction","Philosophy","Literature","France"],
        image: stranger,
        description:`Published in 1942 by French author Albert Camus, The Stranger has long been considered a classic of twentieth-century literature. Le Monde ranks it as number one on its "100 Books of the Century" list. Through this story of an ordinary man unwittingly drawn into a senseless murder on a sundrenched Algerian beach, Camus explores what he termed "the nakedness of man faced with the absurd."`
    },
    {
        id:18,
        title: "The Mahabharata",
        author: "Vedh Vyasa",
        rating:4.32,
        genre:["Classics",'Mythology',"Religion","India","Philosophy","Poetry","Fiction"],
        image: mahabharata,
        description:`A bitter, generation-spanning conflict between two great ruling families for India's most precious lands forms the enthralling central thread of "Mahabharata." It is this sweeping, shifting struggle - with its magnificent cast of characters and its deep moral ramifications - that William Buck brings to us in this beautiful retelling of the ancient Sanskrit epic. The men and women, gods, demons, and animals are once again restored to life as they take part in this drama of savage battle and tender love, sensuous celebration and profound meditation.`
    },
    {
        id:19,
        title: "Ramayana",
        author: "Valmiki",
        rating:4.19,
        genre:["Classics","Mythology","Religion","India","Poetry","Fiction"],
        image: ramayana,
        description:`The Ramayana is, quite simply, the greatest of Indian epics - and one of the world's supreme masterpieces of storytelling 'Almost every individual living in India,' writes R. K. Narayan in the Introduction to this new interpretation, 'is aware of the story of The Ramayana. Everyone of whatever age, outlook, education or station in life knows the essential part of the epic and adores the main figures in it - Rama and Sita. Every child is told the story at bedtime . . . The Ramayana pervades our cultural life.' Although the Sanskrit original was composed by Valmiki, probably around the fourth century BC, poets have produced countless variant versions in different languages. Here, drawing his inspiration from the work of an eleventh-century Tamil poet called Kamban, Narayan has used the talents of a master novelist to recreate the excitement and joy he has found in the original. It can be enjoyed and appreciated, he suggests, for its psychological insight, its spiritual depth and its practical wisdom - or just as a thrilling tale of abduction, battle and courtship played out in a universe thronged with heroes, deities and demons.`
    },
    {
        id:20,
        title: "Words of Radiance",
        author: "Brandon Sanderson",
        rating:4.76,
        genre:["Epic" ,"Fantasy","Fiction","Magic"],
        image: words_of_radiance,
        description:`Expected by his enemies to die the miserable death of a military slave, Kaladin survived to be given command of the royal bodyguards, a controversial first for a low-status "darkeyes." Now he must protect the king and Dalinar from every common peril as well as the distinctly uncommon threat of the Assassin, all while secretly struggling to master remarkable new powers that are somehow linked to his honorspren, Syl.\nThe Assassin, Szeth, is active again, murdering rulers all over the world of Roshar, using his baffling powers to thwart every bodyguard and elude all pursuers. Among his prime targets is Highprince Dalinar, widely considered the power behind the Alethi throne. His leading role in the war would seem reason enough, but the Assassin's master has much deeper motives.\nBrilliant but troubled Shallan strives along a parallel path. Despite being broken in ways she refuses to acknowledge, she bears a terrible burden: to somehow prevent the return of the legendary Voidbringers and the civilization-ending Desolation that will follow. The secrets she needs can be found at the Shattered Plains, but just arriving there proves more difficult than she could have imagined.\nMeanwhile, at the heart of the Shattered Plains, the Parshendi are making an epochal decision. Hard pressed by years of Alethi attacks, their numbers ever shrinking, they are convinced by their war leader, Eshonai, to risk everything on a desperate gamble with the very supernatural forces they once fled. The possible consequences for Parshendi and humans alike, indeed, for Roshar itself, are as dangerous as they are incalculable.`
    },
    {
        id:21,
        title: "Harry Potter and the Deathly Hallows",
        author: "J.K. Rowling",
        rating:4.62,
        genre:["Fantasy", "Fiction", "Magic","Young Adult","Adventure"],
        image: deathly_hallows,
        description:`Harry has been burdened with a dark, dangerous and seemingly impossible task: that of locating and destroying Voldemort's remaining Horcruxes. Never has Harry felt so alone, or faced a future so full of shadows. But Harry must somehow find within himself the strength to complete the task he has been given. He must leave the warmth, safety and companionship of The Burrow and follow without fear or hesitation the inexorable path laid out for him...\nIn this final, seventh installment of the Harry Potter series, J.K. Rowling unveils in spectacular fashion the answers to the many questions that have been so eagerly awaited.`
    },
    {
        id:22,
        title: "Fourth Wing",
        author: "Rebecca Yarros",
        rating:4.58,
        genre:["Romance", "Fantasy","Fiction"],
        image: fourth_wing,
        description:`Twenty-year-old Violet Sorrengail was supposed to enter the Scribe Quadrant, living a quiet life among books and history. Now the commanding general—also known as her tough-as-talons mother—has ordered Violet to join the hundreds of candidates striving to become the elite of Navarre: dragon riders.\nBut when you are smaller than everyone else and your body is brittle, death is only a heartbeat away...because dragons don’t bond to “fragile” humans; they incinerate them. With fewer dragons willing to bond than cadets, most would kill Violet to better their chances of success. The rest would kill her just for being her mother’s daughter—like Xaden Riorson, the most powerful and ruthless wingleader in the Riders Quadrant. She’ll need every edge her wits can give her just to see the next sunrise.\nYet with every day that passes, the war outside grows deadlier; the kingdom's protective wards are failing; and the death toll continues to rise. Even worse, Violet begins to suspect leadership is hiding a terrible secret.`
    },
    {
        id:23,
        title: "Crooked Kingdom",
        author: "Leigh Bardugo",
        rating:4.57,
        genre:["Fantasy", "Young Adult","Fiction","Romance","Magic","LGBT"],
        image: crooked_kingdom,
        description:`Welcome to the world of Grisha. Kaz Brekker and his crew of deadly outcasts have just pulled off a heist so daring even they didn't think they'd survive. But instead of divvying up a fat reward, they're right back to fighting for their lives.\nDouble-crossed and badly weakened, the crew is low on resources, allies, and hope. As powerful forces from around the world descend on Ketterdam to root out the secrets of the dangerous drug known as jurda parem, old rivals and new enemies emerge to challenge Kaz's cunning and test the team's fragile loyalties.\nA war will be waged on the city's dark and twisting streets - a battle for revenge and redemption that will decide the fate of the Grisha world.`
    },
    {
        id:24,
        title: "A Court of Mist and Fury",
        author: "Sarah J. Maas",
        rating:4.64,
        genre:["Fantasy", "Fiction",'Young Adult', "Romance"],
        image: court_of_mist_and_fury,
        description:`Feyre has undergone more trials than one human woman can carry in her heart. Though she's now been granted the powers and lifespan of the High Fae, she is haunted by her time Under the Mountain and the terrible deeds she performed to save the lives of Tamlin and his people.\nAs her marriage to Tamlin approaches, Feyre's hollowness and nightmares consume her. She finds herself split into two different one who upholds her bargain with Rhysand, High Lord of the feared Night Court, and one who lives out her life in the Spring Court with Tamlin. While Feyre navigates a dark web of politics, passion, and dazzling power, a greater evil looms. She might just be the key to stopping it, but only if she can harness her harrowing gifts, heal her fractured soul, and decide how she wishes to shape her future-and the future of a world in turmoil.`
    },
    {
        id:25,
        title:"The Return of the King",
        author:"J.R.R. Tolkien",
        rating:4.58,
        genre:["Fantasy","Fiction","Adventure","Epic","Fantasy", "Classics"],
        image:return_of_the_king,
        description:`Feyre has undergone more trials than one human woman can carry in her heart. Though she's now been granted the powers and lifespan of the High Fae, she is haunted by her time Under the Mountain and the terrible deeds she performed to save the lives of Tamlin and his people.\nAs her marriage to Tamlin approaches, Feyre's hollowness and nightmares consume her. She finds herself split into two different one who upholds her bargain with Rhysand, High Lord of the feared Night Court, and one who lives out her life in the Spring Court with Tamlin. While Feyre navigates a dark web of politics, passion, and dazzling power, a greater evil looms. She might just be the key to stopping it, but only if she can harness her harrowing gifts, heal her fractured soul, and decide how she wishes to shape her future-and the future of a world in turmoil.`
    },
    {
        id:26,
        title: "Amma Diarylo Konni Pageelu",
        author: "Ravi Mantri",
        rating: 4.38,
        genre:["Romance","Fiction","Drama"],
        image: amma_diary,
        description: `నాకో సంగతి చెప్పు... అసలు ఎవరైనా నీకు ఇంతకు ముందు ఉత్తరం రాశారా? ప్రేమలేఖలో, మామూలు లేఖలో. పోనీ నువ్వెప్పుడైనా రాశావా? మామూలుగా మనం రోజూ మాట్లాడుకునే మాటల్నే పొందిగ్గా పేర్చి కాయితం మీద పెడితే ఉత్తరం అయిపోతుందనుకునే అల్పసంతోషిని నేను. ఇవాళెందుకో ఇప్పటికిప్పుడే నీకో ప్రేమకథ చెప్పాలనిపించి, నీకు ఉత్తరాలు చదివే అలవాటుందో లేదో తెలీకుండానే రాసేస్తున్నాను.
బహుశా నేను అమ్మకథని చెప్పాలనుకోవడం దగ్గర, అమ్మకి కూడా ప్రేమకథ ఉంటుందనుకోవడం దగ్గర ఈ ప్రయాణం మొదలై ఉండొచ్చు. వెన్నెల రాత్రుల్లో అలల్ని లెక్కపెడుతూ, కలల్ని దాచుకుంటూ నేను ఇష్టంగా రాసిన ప్రేమలేఖే నా ఈ అమ్మడైరీలో కొన్నిపేజీలు.
ఇది అమ్మ ప్రేమకథ.`
    }
]

export default books;