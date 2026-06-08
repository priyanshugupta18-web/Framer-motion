import React from "react";
import { anticipate, useScroll, motion } from "motion/react";

const App = () => {
  const { scrollYProgress } = useScroll();
  return (
    <div className="bg-slate-800">
      {/* <div className="h-screen w-full bg-slate-800">
        <motion.div 
        animate={{
          x:1000,
          rotate:360
        }}
        transition={{
          duration:3,
          delay:1
        }}
        className="h-50 w-50 bg-sky-600 border-2 border-white"
        >
        </motion.div>
      </div> */}
      <div className="h-screen w-full ">
        <motion.div
          style={{
            scaleX: scrollYProgress,
          }}
          className="w-full h-2 fixed origin-left left-0 top-0 bg-sky-400"
        ></motion.div>
        {/* <motion.div 
        animate={{
          x:[100,800,800,100,100],
          y:[100,100,300,300,100],
          rotate:[0,360,0,-360, 0],
        }}
        transition={{
          duration:3,
          repeat:Infinity,
          ease: "anticipate",
          delay:1
        }}
        className="h-50 w-50 bg-sky-600 border-2 border-white"
        ></motion.div> */}

        {/* <motion.div
        initial={{
          x:50,
          y:50,
        }}
        whileHover={{
          backgroundColor:'red',
          borderColor:'black',
        }}
        whileTap={{
          scale:1.2,
        }}
        drag
        whileDrag={{
          backgroundColor:'green',
        }}
        dragConstraints={{
          left:0,
          right:1000,
          top:0,
          bottom:400,
        }}
        dragDirectionLock='true'
        className="h-50 w-50 bg-sky-600 border-2 border-white">
        </motion.div> */}

        <h1 className="font-bold text-4xl text-white text-center">
          Frontend Developer
        </h1>
        <p className="mx-5 text-white text-lg tracking-wider mt-3">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt,
          dolores deleniti. Temporibus culpa quibusdam, obcaecati beatae ipsam
          ut accusamus quisquam nemo a repellat aliquid esse quia molestiae ea
          facilis id soluta, perferendis tempore! Quo placeat vero aliquam
          perferendis porro facere nemo unde voluptate fugit necessitatibus enim
          voluptates ipsum deserunt ad perspiciatis dolor nam natus dolores,
          dicta laborum saepe facilis sunt fugiat. Dolor, mollitia. Ullam
          tempore ad atque, sequi aspernatur ipsa ipsum doloribus dolore,
          laborum, molestiae Lorem ipsum dolor sit amet consectetur adipisicing
          elit. Enim fugit eius quam ea vero quas maiores possimus aperiam
          quaerat aliquam reiciendis magni iure autem, dolorum incidunt fugiat
          debitis, esse, voluptatum impedit explicabo pariatur! Eveniet magnam
          necessitatibus corporis soluta totam id illum dignissimos labore quos
          vel harum deleniti cumque alias quam voluptate cum laudantium
          accusamus eius, perspiciatis ullam eaque nesciunt debitis. Recusandae
          laboriosam tempore error expedita hic autem veritatis exercitationem
          voluptas voluptate incidunt quia quae molestias itaque, voluptatum
          velit suscipit impedit. Maiores, accusamus animi repellat repudiandae
          consequatur recusandae mollitia nesciunt nostrum perspiciatis. Nam
          labore praesentium ut officiis facere nobis doloremque quas tenetur
          nemo! Voluptates, exercitationem! Magni eligendi accusantium optio
          sunt ut reiciendis facere, veritatis sit est commodi quod, delectus
          temporibus voluptatum. Nesciunt voluptas aut qui repellendus
          laboriosam repellat voluptatem sint incidunt nulla officia reiciendis
          dicta, dolor possimus similique itaque ipsam ex quae ratione quod.
          Deserunt, molestias? Animi quis illo praesentium similique quod
          perferendis reprehenderit laboriosam maiores dolores autem blanditiis,
          necessitatibus quam at nobis ad iure dolor. Facere nemo molestias ad
          doloribus veniam. Vel, delectus? Nulla voluptates optio praesentium
          doloremque a sint inventore, consequatur exercitationem officiis aut
          reiciendis facere harum quis rem illum animi dolores ea unde labore?
          Omnis error ad voluptatem iusto aut doloribus sit in ab, dolorem
          labore vitae nesciunt incidunt blanditiis nobis earum similique
          pariatur non alias? Labore dignissimos quas fugit asperiores assumenda
          minus provident similique atque iste. Aspernatur fuga cumque nobis
          molestiae ipsa incidunt sit commodi nihil, hic adipisci sed
          dignissimos quasi ea, vero, debitis ratione dolore! Necessitatibus a
          deserunt ipsum sed fuga dolor labore non hic fugit, perspiciatis
          doloribus illum error possimus ipsa nostrum nisi. Libero at repellat
          autem ipsa. Dicta rerum quam iusto, ad doloribus dolores cumque
          consequuntur expedita nobis repellat veniam ex amet culpa magni
          sapiente nulla veritatis voluptates quas commodi, eligendi sit quo
          minus? illum eum! Harum voluptates similique possimus illo ab, vel
          quidem magni consequuntur quisquam molestias itaque earum odit sed
          aspernatur explicabo eveniet facilis ipsa repudiandae nostrum soluta
          atque incidunt doloremque delectus? Pariatur ipsum perferendis
          perspiciatis dolor qui quae, beatae enim ea placeat deleniti ducimus
          rem nemo maxime exercitationem veritatis deserunt et error non eaque
          repudiandae. Officia assumenda delectus in nihil quidem eaque quod,
          harum beatae ullam nulla minus unde quaerat nesciunt facere
          accusantium quibusdam voluptatibus, quae totam nostrum mollitia iusto
          animi sunt. Doloremque doloribus animi amet officiis saepe voluptates
          modi perspiciatis reiciendis architecto ducimus reprehenderit, aperiam
          est tempore excepturi fugit sequi eos? Dolore quaerat at enim facere.
          Incidunt molestias quam reiciendis neque accusantium perferendis
          mollitia fugit obcaecati perspiciatis magni ex et, ab atque ipsa hic
          eos quae architecto eum nemo a non, facere qui? Error, alias quo
          doloremque illum possimus fuga repudiandae animi eligendi laborum
          corporis explicabo. Ipsam eum expedita sed reprehenderit tempora
          praesentium, quae maiores vero facilis modi pariatur similique veniam,
          blanditiis deleniti, quasi quam libero possimus officiis excepturi
          ipsa? Fugiat, excepturi! Autem impedit nisi eaque omnis delectus aut
          officia cum velit, est, labore quisquam, praesentium ipsa itaque!
          Eligendi harum optio commodi autem, nulla odit! Error impedit maiores
          vitae sed repellat, corrupti aut animi suscipit alias, consectetur non
          consequatur, sequi eius? Suscipit eligendi tempore natus est harum,
          nobis necessitatibus, unde perspiciatis aut velit accusamus ipsam ea
          voluptatibus id? Eum consequuntur velit, ducimus voluptates a dolorem
          nam obcaecati maxime fugit. Recusandae illo placeat voluptates quae
          nostrum esse doloribus? Quia beatae facilis quod explicabo nostrum
          adipisci, aut omnis eaque illo eos veniam quaerat animi corporis nihil
          nisi! Tempore nesciunt reiciendis ea laboriosam accusamus eius libero
          incidunt optio, et sunt nisi. Quisquam unde eveniet totam ducimus,
          porro exercitationem neque aspernatur reprehenderit? Tenetur, ea.
        </p>
      </div>
    </div>
  );
};

export default App;
