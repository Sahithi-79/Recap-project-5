import { useEffect, useState } from "react";
import CommentForm from "./CommentForm";

export type ArtPieceComment = {
  id: string;
  text: string;
  date: string;
};

type CommentsProps = {
  slug: string;
};

export default function Comments({ slug }: CommentsProps) {
  const [commentList, setCommentList] = useState<ArtPieceComment[]>([]);

  // Load comments for this artwork
  useEffect(() => {
    const savedComments = localStorage.getItem(`comments-${slug}`);

    if (savedComments) {
      setCommentList(JSON.parse(savedComments));
    } else {
      setCommentList([]);
    }
  }, [slug]);

  // Save comments whenever the list changes
  useEffect(() => {
    localStorage.setItem(`comments-${slug}`, JSON.stringify(commentList));
  }, [slug, commentList]);

  function handleAddComment(text: string) {
    const newComment: ArtPieceComment = {
      id: crypto.randomUUID(),
      text,
      date: new Date().toISOString(),
    };

    setCommentList((previousComments) => [...previousComments, newComment]);
  }

  return (
    <section className="comments">
      <h2>Comments</h2>

      {commentList.length === 0 ? (
        <p>No comments yet.</p>
      ) : (
        <ul>
          {commentList.map((comment) => (
            <li key={comment.id}>
              <p>{comment.text}</p>
              <time dateTime={comment.date}>
                {new Date(comment.date).toLocaleString()}
              </time>
            </li>
          ))}
        </ul>
      )}

      <CommentForm onAddComment={handleAddComment} />
    </section>
  );
}
