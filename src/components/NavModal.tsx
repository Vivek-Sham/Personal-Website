"use client";
import React from "react";
import Link from "next/link";

import {
  Modal,
  ModalBody,
  ModalContent,
  ModalTrigger,
  Close,
} from "@/components/ui/animated-modal";
import { Menu } from "@/assets/icons/Menu";

import { motion } from "framer-motion";
import { cubicBezier } from "framer-motion";
const ease = cubicBezier(0.76, 0, 0.24, 1);

const itemVariants = {
  closed: {
    opacity: 0,
    y: 20,
    transition: { duration: 0.4, ease },
  },
  open: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease },
  },
};
export function NavModal() {
  return (
    <Modal>
      <ModalTrigger>
        <div
          className="focus:outline-none border-input border p-2 rounded-md flex items-center justify-center"
          role="button"
          aria-label="Open Navigation Modal"
        >
          <Menu className="h-[1.2rem] w-[1.2rem] transition-all duration-300" />
        </div>
      </ModalTrigger>
      <ModalBody className="mx-[2rem]  border-input border rounded-md ">
        <ModalContent className="flex justify-center">
          <div className="py-10 flex flex-col justify-center items-center">
            <motion.ul
              className="flex flex-col gap-8 items-center text-lg"
              initial="closed"
              animate="open"
              exit="closed"
              variants={{
                open: { transition: { staggerChildren: 0.1 } },
                closed: {
                  transition: { staggerChildren: 0.05, staggerDirection: -1 },
                },
              }}
            >
              <motion.li variants={itemVariants}>
                <Link href="/">
                  <Close>&lt;/Home&gt;</Close>
                </Link>
              </motion.li>
              <motion.li variants={itemVariants}>
                <Link href="/about">
                  <Close>&lt;/About&gt;</Close>
                </Link>
              </motion.li>
              <motion.li variants={itemVariants}>
                <Link href="/qualifications">
                  <Close>&lt;/Qualifications&gt;</Close>
                </Link>
              </motion.li>
              <motion.li variants={itemVariants}>
                <Link href="/projects">
                  <Close>&lt;/Projects&gt;</Close>
                </Link>
              </motion.li>
            </motion.ul>
          </div>
        </ModalContent>
      </ModalBody>
    </Modal>
  );
}
