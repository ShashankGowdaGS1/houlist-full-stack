import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./accordion";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function FAQSection() {

  const faqItems = [
    {
      id: "item-1",
      question: "How do I schedule a property visit?",
      answer:
        "You can book a property visit directly from the property card by clicking 'Book Appointment'. Our team will contact you to confirm the visit.",
    },
    {
      id: "item-2",
      question: "Can I download the property layout plan?",
      answer:
        "Yes. Every property includes a downloadable layout plan so you can review the design, room sizes, and property structure before visiting.",
    },
    {
      id: "item-3",
      question: "Are the property listings verified?",
      answer:
        "All listings on Houlist are verified by our team to ensure accurate information about pricing, location, and property specifications.",
    },
    {
      id: "item-4",
      question: "Do you provide home loan assistance?",
      answer:
        "Yes. We collaborate with leading banks and financial partners to help buyers get competitive home loan offers.",
    },
    {
      id: "item-5",
      question: "Is there any service fee for buyers?",
      answer:
        "No hidden fees. Houlist provides transparent pricing and support to help you find the perfect home.",
    },
  ];

  return (
    <section className="py-15 bg-muted">

      <div className="max-w-7xl mx-auto px-6">

        {/* SECTION TITLE */}
        <div className="text-center mb-20">

          <p
            className="uppercase tracking-[0.45em] text-sm mb-4"
            style={{ color: "var(--color-primary)" }}
          >
            Frequently Asked Questions
          </p>

          <h2
            className="text-5xl md:text-6xl font-bold leading-tight"
            style={{ color: "var(--color-primary)" }}
          >
            Got Questions? <br />
            <span className="font-light text-secondary">We Have Answers</span>
          </h2>

          <div
            className="w-20 h-1 mx-auto mt-6 rounded"
            style={{ background: "var(--color-secondary)" }}
          />
        </div>


        {/* CENTERED FAQ */}
        <div className="max-w-3xl mx-auto">

          <Accordion type="single" collapsible className="space-y-4">

            {faqItems.map((item) => (
              <AccordionItem
                key={item.id}
                value={item.id}
                className="rounded-xl bg-white border border-border px-6"
                style={{ boxShadow: "var(--shadow-card)" }}
              >

                <AccordionTrigger className="text-lg font-medium py-5 hover:no-underline">
                  {item.question}
                </AccordionTrigger>

                <AccordionContent>
                  <BlurredStagger text={item.answer} />
                </AccordionContent>

              </AccordionItem>
            ))}

          </Accordion>

        </div>

      </div>

    </section>
  );
}


export function BlurredStagger({ text }) {

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.015 },
    },
  };

  const letterAnimation = {
    hidden: {
      opacity: 0,
      filter: "blur(10px)",
    },
    show: {
      opacity: 1,
      filter: "blur(0px)",
    },
  };

  return (
    <motion.p
      variants={container}
      initial="hidden"
      animate="show"
      className="text-muted-foreground leading-relaxed pb-6"
    >
      {text.split("").map((char, index) => (
        <motion.span
          key={index}
          variants={letterAnimation}
          transition={{ duration: 0.3 }}
          className="inline-block"
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </motion.p>
  );
}