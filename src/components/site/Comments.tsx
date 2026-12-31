import { useCallback, useEffect, useState, type FormEvent } from "react";

// 这两个值本来就是公开的。数据安全靠 Supabase 里的权限规则（RLS）。
// 这里永远不要放 secret / service_role 密钥。
const SUPABASE_URL = "https://vaefskpenkhjwxwaunsv.supabase.co";
const SUPABASE_KEY = "sb_publishable_OmUwO27bqneI5Y11gI0vGQ_qLawBaym";
const ENDPOINT = `${SUPABASE_URL}/rest/v1/comments`;

type Comment = { id: number; nickname: string | null; content: string; created_at: string };

export function Comments({ slug }: { slug: string }) {
  const [comments, setComments] = useState<Comment[] | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  const load = useCallback(async () => {
    const query = new URLSearchParams({
      select: "id,nickname,content,created_at",
      post_slug: `eq.${slug}`,
      order: "created_at.asc",
    });
    try {
      const res = await fetch(`${ENDPOINT}?${query}`, { headers: { apikey: SUPABASE_KEY } });
      if (!res.ok) throw new Error(String(res.status));
      setComments((await res.json()) as Comment[]);
    } catch {
      setLoadFailed(true);
    }
  }, [slug]);

  useEffect(() => {
    void load();
  }, [load]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const field = (name: string) => String(data.get(name) ?? "").trim();
    // 隐藏的陷阱字段：真人看不到，填了的基本是机器人。
    if (field("website")) return;
    if (!field("content")) return;

    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          apikey: SUPABASE_KEY,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify({
          post_slug: slug,
          nickname: field("nickname") || null,
          email: field("email") || null,
          content: field("content"),
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
      await load();
    } catch {
      setStatus("failed");
    }
  }

  return (
    <section className="comments" aria-labelledby="comments-title">
      <h2 className="comments__title" id="comments-title">
        评论
      </h2>

      {loadFailed ? (
        <p className="comments__note">评论暂时加载不出来。</p>
      ) : comments === null ? (
        <p className="comments__note">加载中……</p>
      ) : comments.length === 0 ? (
        <p className="comments__note">还没有评论。</p>
      ) : (
        <ul className="comments__list">
          {comments.map((c) => (
            <li key={c.id}>
              <p className="comments__meta">
                <strong>{c.nickname || "匿名"}</strong>
                <time dateTime={c.created_at}>{c.created_at.slice(0, 10)}</time>
              </p>
              <p className="comments__body">{c.content}</p>
            </li>
          ))}
        </ul>
      )}

      <form className="comments__form" onSubmit={submit}>
        <input name="nickname" maxLength={30} placeholder="昵称（选填）" aria-label="昵称" />
        <input
          name="email"
          type="email"
          maxLength={254}
          placeholder="输入你的电子邮件让我联系到你（选填）"
          aria-label="电子邮件"
        />
        <p className="comments__note">邮箱不会公开。</p>
        <textarea
          name="content"
          required
          rows={4}
          maxLength={2000}
          placeholder="写下你的评论"
          aria-label="评论内容"
        />
        <input
          className="comments__trap"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />
        <button type="submit" disabled={status === "sending"}>
          {status === "sending" ? "提交中……" : "提交评论"}
        </button>
        <p className="comments__note" role="status">
          {status === "sent" ? "评论已发布。" : null}
          {status === "failed" ? "提交失败，请稍后再试。" : null}
        </p>
      </form>
    </section>
  );
}
