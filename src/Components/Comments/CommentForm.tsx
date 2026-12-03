import { useState } from "react";

type CommentFormProps = {
  onAddComment: (text: string) => void;
};

export default function CommentForm({ onAddComment }: CommentFormProps) {
  const [commentText, setCommentText] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedComment = commentText.trim();

    if (trimmedComment === "") {
      return;
    }

    onAddComment(trimmedComment);
    setCommentText("");
  }

  return (
    <form className="comment-form" onSubmit={handleSubmit}>
      <label htmlFor="comment">Add a comment</label>

      <textarea
        id="comment"
        value={commentText}
        onChange={(event) => setCommentText(event.target.value)}
        placeholder="Write your comment..."
        required
      />

      <button type="submit">Submit</button>
    </form>
  );
}
