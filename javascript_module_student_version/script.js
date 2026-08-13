const users = [
  {
    id: 1,
    name: "山田 太郎",
    role: "フロントエンドエンジニア",
    description: "UI実装とアクセシビリティ改善が得意です。",
    imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    name: "佐藤 花子",
    role: "バックエンドエンジニア",
    description: "API設計とデータベース設計を担当しています。",
    imageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    name: "鈴木 健",
    role: "デザイナー",
    description: "情報設計とデザインシステム構築が得意です。",
    imageUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    name: "高橋 美咲",
    role: "QAエンジニア",
    description: "テスト設計と品質改善を推進しています。",
    imageUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 5,
    name: "伊藤 翔",
    role: "フロントエンドエンジニア",
    description: "JavaScriptのパフォーマンス改善が得意です。",
    imageUrl: "https://images.unsplash.com/photo-1504257432389-52343af06ae3?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6,
    name: "中村 葵",
    role: "プロジェクトマネージャー",
    description: "進行管理とチーム連携の最適化を担当しています。",
    imageUrl: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=800&q=80"
  }
];
// HTML要素を取得
const cardListElement = document.getElementById("cardList");
const resultCountElement = document.getElementById("resultCount");
const emptyMessageElement = document.getElementById("emptyMessage");
const profileCardTemplate = document.getElementById("profileCardTemplate");
const searchInputElement = document.getElementById("searchInput");
const searchButtonElement = document.getElementById("searchButton");

// 表示件数を更新
function updateResultCount(count) {
  resultCountElement.textContent = `${count}件表示`;
}

// 検索結果が0件のときのメッセージ表示/非表示を切り替え
function toggleEmptyMessage(shouldShow) {
  emptyMessageElement.classList.toggle("is-hidden", !shouldShow);
}

// ユーザーデータ1件分のカード要素をテンプレートから生成
function createCard(user) {
  // template要素を複製して、カードの土台を作成
  const cardFragment = profileCardTemplate.content.cloneNode(true);
  const imageElement = cardFragment.querySelector(".profile-image");
  const roleElement = cardFragment.querySelector(".profile-role");
  const nameElement = cardFragment.querySelector(".profile-name");
  const descriptionElement = cardFragment.querySelector(".profile-description");

  // カードの中身
  imageElement.src = user.imageUrl;
  imageElement.alt = `${user.name}のプロフィール画像`;
  roleElement.textContent = user.role;
  nameElement.textContent = user.name;
  descriptionElement.textContent = user.description;

  return cardFragment;
}

// ユーザー一覧を画面に表示
function renderCards(userList) {
  // 再描画前に既存のカードをクリア
  cardListElement.innerHTML = "";
  // ユーザーごとにカード作成、追加
  for (let i = 0; i < userList.length; i++) {
    const user = userList[i];
  const card = createCard(user);
  cardListElement.appendChild(card);
  }
  // 件数表示と空状態メッセージを最新状態に同期
  updateResultCount(userList.length);
  toggleEmptyMessage(userList.length === 0);
}

//  検索・絞り込みを行う関数
function filterUsers(keyword) {
  // 前後空白を除去し、大文字小文字を区別しない比較用に正規化
  const normalizedKeyword = keyword.trim().toLowerCase();
  // 空文字の場合は全件表示
  if(normalizedKeyword === ""){
    return users;
  }
// 名前または役職にキーワードを含むユーザーのみ返却
   return users.filter((user) => {
    return (
  user.name.toLowerCase().includes(normalizedKeyword) ||
  user.role.toLowerCase().includes(normalizedKeyword)
);
});
}

// 検索結果で一覧を表示
function handleSearch() {
  const keyword = searchInputElement.value;
  const result = filterUsers(keyword);
  renderCards(result);
}

// 検索ボタンクリック時に検索処理を実行
  searchButtonElement.onclick = () => {
    handleSearch();
};

// 画面を開いたときに users を一覧表示
renderCards(users);

