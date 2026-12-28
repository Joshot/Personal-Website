"use client";
import { motion } from "framer-motion";
import { Database, KeyRound, Network, Server, Cloud } from "lucide-react";

export default function StageLogic() {
  const nodes = [
    { icon: <Database size={20} />, label: "Database", x: "10%", y: "20%" },
    { icon: <KeyRound size={20} />, label: "Auth", x: "80%", y: "30%" },
    { icon: <Server size={20} />, label: "API", x: "20%", y: "80%" },
    { icon: <Cloud size={20} />, label: "Deploy", x: "70%", y: "75%" },
  ];

  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section id="stage-04" className="min-h-[90vh] py-28 flex items-center relative z-10 bg-[#f6f4ee] border-y border-[#e5e1d5]">
      <div className="max-w-4xl mx-auto px-6 w-full lg:pl-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
          <div className="order-2 md:order-1 relative w-full h-[380px] border border-[#e3dfd4] rounded-3xl bg-white overflow-hidden shadow-sm">
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              {nodes.map((node, i) => (
                <motion.line
                  key={`line-${i}`}
                  x1="50%" y1="50%"
                  x2={node.x} y2={node.y}
                  stroke="#2f5df5"
                  strokeWidth="2"
                  strokeOpacity="0.3"
                  strokeDasharray="4 4"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: i * 0.2 }}
                />
              ))}
              {nodes.map((node, i) => (
                <motion.circle
                  key={`dot-${i}`}
                  r="3.5"
                  fill="#f04e5e"
                  initial={{ cx: "50%", cy: "50%", opacity: 0 }}
                  animate={{ cx: [null, node.x, "50%"], cy: [null, node.y, "50%"], opacity: [0, 1, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: i * 0.5, ease: "linear" }}
                />
              ))}
            </svg>

            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-[#2f5df5] rounded-full flex items-center justify-center shadow-lg z-10"
            >
              <Network className="text-white" size={28} />
            </motion.div>

            {nodes.map((node, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2"
                style={{ left: node.x, top: node.y }}
              >
                <div className="w-10 h-10 bg-[#f6f4ee] border border-[#dfdbd0] rounded-full flex items-center justify-center text-[#2f5df5] shadow-sm">
                  {node.icon}
                </div>
                <span className="text-[#526076] text-[10px] font-bold tracking-wider uppercase">{node.label}</span>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            transition={{ staggerChildren: 0.15 }}
            className="order-1 md:order-2 text-[#141c2f]"
          >
            <motion.div variants={textVariants} className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white text-[#2f5df5] mb-6 border border-[#e3dfd4]">
              <Network size={24} />
            </motion.div>
            <motion.h2 variants={textVariants} className="text-3xl md:text-5xl font-extrabold mb-5 tracking-tight">
              Connect the Logic
            </motion.h2>
            <motion.p variants={textVariants} className="text-[#526076] text-base leading-relaxed mb-7">
              Interfaces wired to structured databases, authentication, REST APIs, and dependable deployments.
            </motion.p>

            <motion.div variants={textVariants} className="bg-white border border-[#e3dfd4] p-5 rounded-2xl">
              <h4 className="font-bold text-sm text-[#0d9488] mb-1.5 flex items-center gap-2">
                <Database size={16} /> SQL, NoSQL &amp; Supabase
              </h4>
              <p className="text-[#526076] text-xs leading-relaxed">
                MySQL, PostgreSQL, MongoDB, SQL Server, and Supabase for auth, storage, and transactional data.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
