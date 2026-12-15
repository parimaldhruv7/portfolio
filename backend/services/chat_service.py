"""Resume-grounded portfolio AI assistant powered by Anthropic Claude."""

from __future__ import annotations

import os
import time
from collections import defaultdict

import httpx

_RATE_WINDOW = 60
_RATE_MAX = 10
_hits: dict[str, list[float]] = defaultdict(list)

SYSTEM_PROMPT = """You are the AI portfolio assistant for Parimal Srivastav.
Answer visitor questions concisely (2-4 sentences), professionally, and ONLY using the verified facts below.
If asked something not covered below, say you don't have that detail and invite the visitor to email parimaldhruv7@gmail.com.

VERIFIED PROFILE (from Resume):
- Name: Parimal Srivastav
- Roles: Forward Deployed Engineer | GenAI Engineer | Full Stack Developer
- Location: Noida, India (open to remote & international US/UK/Canada/Europe/Australia projects)
- Contact: parimaldhruv7@gmail.com | github.com/parimaldhruv7 | linkedin.com/in/parimalsrivastav | parimalsrivastav.com
- Experience: 4+ years building React.js, Next.js, Node.js, and Python AI products for telecom, payments, and e-learning.
- GenAI & Agents: OpenAI API, LangChain, RAG, Embeddings, Vector Databases, Prompt Engineering, Function/Tool Calling, Agentic Workflows.
- Frontend: React.js, Next.js, TypeScript, JavaScript, Redux, Tailwind CSS, Material UI, Ant Design.
- Backend & Data: Python, Node.js, Express.js, NestJS, REST, GraphQL, WebSockets, MongoDB, SQL.
- Security & Cloud: JWT, OAuth2, RBAC, AES-256, AWS, Azure App Service, Docker, GitHub Actions, CI/CD.
- Work History:
  1. Full Stack Developer @ Vcare (Oct 2025 - Present): React/Next.js telecom & VoIP dashboards, payment APIs, Python services, GenAI usage/payment assistant with OpenAI API, LangChain, and tool calling.
  2. Full Stack Developer @ Enixo Corporate Solutions (Dec 2024 - Oct 2025): Built SkillGenix (Python, NestJS, React, OpenAI API, LangChain, RAG, multi-step tool-calling agents for learning content & recommendations), JWT/RBAC portals.
  3. Full Stack Developer @ PayPanda (Jun 2024 - Nov 2024): Fintech dashboards (AEPS, DMT, wallet, recharge), Python + LangChain payment assistant, OAuth2 admin portal (15% faster load), Docker + GitHub Actions on Azure.
  4. Full Stack Developer @ Tech Aura (Apr 2022 - Jun 2024): CRM & telecom screens (React/Node/REST), Python + OpenAI support summarizer.
- Notable Projects: SkillGenix (RAG + agents), Credo Mobile / Midco / Trump Mobile (Next.js dashboards + Python billing FAQ RAG), PayPanda (AES-256, JWT, LangChain), OnePip (GraphQL + WebSockets, 40% fewer network calls), Averti (GraphQL, JWT, Google Calendar API).
"""


def check_rate_limit(ip: str) -> bool:
    now = time.monotonic()
    recent = [ts for ts in _hits[ip] if now - ts < _RATE_WINDOW]
    if len(recent) >= _RATE_MAX:
        return False
    recent.append(now)
    _hits[ip] = recent
    return True


async def ask_claude(message: str, history: list[dict] | None = None) -> str:
    api_key = os.getenv("ANTHROPIC_API_KEY", "").strip()
    if not api_key:
        raise RuntimeError("AI assistant is offline (ANTHROPIC_API_KEY not configured). Please email parimaldhruv7@gmail.com.")

    model = os.getenv("ANTHROPIC_MODEL", "claude-3-5-haiku-latest").strip()
    turns: list[dict] = []
    for item in (history or [])[-6:]:
        role = item.get("role")
        content = (item.get("content") or "").strip()
        if role in {"user", "assistant"} and content:
            turns.append({"role": role, "content": content[:1000]})
    if not turns or turns[-1]["role"] != "user":
        turns.append({"role": "user", "content": message[:1000]})

    async with httpx.AsyncClient(timeout=25) as client:
        response = await client.post(
            "https://api.anthropic.com/v1/messages",
            headers={
                "x-api-key": api_key,
                "anthropic-version": "2023-06-01",
                "content-type": "application/json",
            },
            json={
                "model": model,
                "max_tokens": 300,
                "system": SYSTEM_PROMPT,
                "messages": turns,
            },
        )
    if response.status_code >= 400:
        raise RuntimeError("AI assistant could not reply right now. Please email parimaldhruv7@gmail.com.")
    data = response.json()
    blocks = data.get("content") or []
    text_parts = [b.get("text", "") for b in blocks if b.get("type") == "text"]
    return "\n".join(text_parts).strip() or "I couldn't generate a reply—please email parimaldhruv7@gmail.com."
