import React from "react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "../../src/styles/App.css";
import PostItem from "./PostItem";

function PostList({ posts, title, remove }) {
  if (!posts.length) {
    return (
      <h1 style={{ textAlign: "center", color: "red" }}>Посты не найдены!</h1>
    );
  }

  return (
    <div>
      <h1 style={{ textAlign: "center" }}> {title} </h1>

      <AnimatePresence mode="popLayout">
        {posts.map((post, index) => (
          <motion.div
            key={post.id}
            layout
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{
              duration: 0.3,
              type: "spring",
              stiffness: 200,
              damping: 15
            }}
          >
            <PostItem
              remove={remove}
              number={index + 1}
              post={post}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

export default PostList;
