import { Routes, Route} from 'react-router';

import PublicLayout from './layout/PublicLayout';
import ReaderLayout from './layout/ReaderLayout';
import AuthorLayout from './layout/AuthorLayout';
import EditorLayout from './layout/EditorLayout';
import AdminLayout from './layout/AdminLayout';

// PUBLIC
import Home from './pages/public/Home';
import NewsList from './pages/public/NewsList';
import NewsDetail from './pages/public/NewsDetail';
import CategoryList from './pages/public/CategoryList';
import CategoryNews from './pages/public/CategoryNews';
import SearchPage from './pages/public/SearchPage';
import About from './pages/public/About';
import Contact from './pages/public/Contact';
import Terms from './pages/public/Terms';
import Privacy from './pages/public/Privacy';
import Login from './pages/public/Login';
import Register from './pages/public/Register';
import ForgotPassword from './pages/public/ForgotPassword';
import ResetPassword from './pages/public/ResetPassword';

// READER
import Dashboard from './pages/reader/Dashboard';
import MyReadings from './pages/reader/MyReadings';
import Favorites from './pages/reader/Favorites';
import SavedNews from './pages/reader/SavedNews';
import CommentsList from './pages/reader/CommentsList';
import MyComments from './pages/reader/MyComments';
import ProfileReader from './pages/reader/Profile';
import SettingsReader from './pages/reader/Settings';
import Subscriptions from './pages/reader/Subscriptions';
import Newsletter from './pages/reader/Newsletter';
import ReadingHistory from './pages/reader/ReadingHistory';

// AUTHOR
import AuthorDashboard from './pages/author/Dashboard';
import MyArticles from './pages/author/MyArticles';
import NewArticle from './pages/author/NewArticle';
import EditArticle from './pages/author/EditArticle';
import ArticleStats from './pages/author/ArticleStats';
import CommentsAuthor from './pages/author/Comments';
import PendingArticles from './pages/author/PendingArticles';
import AnalyticsAuthor from './pages/author/Analytics';
import ProfileAuthor from './pages/author/Profile';
import SettingsAuthor from './pages/author/Settings';
import Publications from './pages/author/Publications';

// EDITOR
import EditorDashboard from './pages/editor/Dashboard';
import ArticlesList from './pages/editor/ArticlesList';
import PendingArticlesEditor from './pages/editor/PendingArticles';
import ApproveArticle from './pages/editor/ApproveArticle';
import RejectArticle from './pages/editor/RejectArticle';
import EditArticleEditor from './pages/editor/EditArticle';
import UsersList from './pages/editor/UsersList';
import UserDetail from './pages/editor/UserDetail';
import UserEdit from './pages/editor/UserEdit';
import CategoriesList from './pages/editor/CategoriesList';
import NewCategory from './pages/editor/NewCategory';
import EditCategory from './pages/editor/EditCategory';
import TagsList from './pages/editor/TagsList';
import NewTag from './pages/editor/NewTag';
import Reports from './pages/editor/Reports';
import AnalyticsEditor from './pages/editor/Analytics';
import Moderation from './pages/editor/Moderation';
import Banners from './pages/editor/Banners';

// ADMIN
import AdminDashboard from './pages/superadmin/Dashboard';
import Users from './pages/superadmin/Users';
import UserEditAdmin from './pages/superadmin/UserEdit';
import Roles from './pages/superadmin/Roles';
import Permissions from './pages/superadmin/Permissions';
import SystemSettings from './pages/superadmin/SystemSettings';
import Logs from './pages/superadmin/Logs';
import Backup from './pages/superadmin/Backup';
import Plugins from './pages/superadmin/Plugins';
import Themes from './pages/superadmin/Themes';
import Cache from './pages/superadmin/Cache';
import EmailSettings from './pages/superadmin/EmailSettings';

// NotFound
import NotFound from './pages/NotFound';

function Router() {
  return (
    <Routes>
      <Route path="/" element={<PublicLayout />}>
        <Route index element={<Home />} />
        <Route path="news" element={<NewsList />} />
        <Route path="news/:id" element={<NewsDetail />} />
        <Route path="categories" element={<CategoryList />} />
        <Route path="category/:slug" element={<CategoryNews />} />
        <Route path="search" element={<SearchPage />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="terms" element={<Terms />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="forgot-password" element={<ForgotPassword />} />
        <Route path="reset-password" element={<ResetPassword />} />
      </Route>

      <Route path="/reader" element={<ReaderLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="readings" element={<MyReadings />} />
        <Route path="favorites" element={<Favorites />} />
        <Route path="saved" element={<SavedNews />} />
        <Route path="comments" element={<CommentsList />} />
        <Route path="my-comments" element={<MyComments />} />
        <Route path="profile" element={<ProfileReader />} />
        <Route path="settings" element={<SettingsReader />} />
        <Route path="subscriptions" element={<Subscriptions />} />
        <Route path="newsletter" element={<Newsletter />} />
        <Route path="history" element={<ReadingHistory />} />
      </Route>

      <Route path="/author" element={<AuthorLayout />}>
        <Route index element={<AuthorDashboard />} />
        <Route path="articles" element={<MyArticles />} />
        <Route path="new-article" element={<NewArticle />} />
        <Route path="edit/:id" element={<EditArticle />} />
        <Route path="stats/:id" element={<ArticleStats />} />
        <Route path="comments" element={<CommentsAuthor />} />
        <Route path="pending" element={<PendingArticles />} />
        <Route path="analytics" element={<AnalyticsAuthor />} />
        <Route path="profile" element={<ProfileAuthor />} />
        <Route path="settings" element={<SettingsAuthor />} />
        <Route path="publications" element={<Publications />} />
      </Route>

      <Route path="/editor" element={<EditorLayout />}>
        <Route index element={<EditorDashboard />} />
        <Route path="articles" element={<ArticlesList />} />
        <Route path="pending" element={<PendingArticlesEditor />} />
        <Route path="approve/:id" element={<ApproveArticle />} />
        <Route path="reject/:id" element={<RejectArticle />} />
        <Route path="edit/:id" element={<EditArticleEditor />} />
        <Route path="users" element={<UsersList />} />
        <Route path="user/:id" element={<UserDetail />} />
        <Route path="user/:id/edit" element={<UserEdit />} />
        <Route path="categories" element={<CategoriesList />} />
        <Route path="categories/new" element={<NewCategory />} />
        <Route path="categories/:id/edit" element={<EditCategory />} />
        <Route path="tags" element={<TagsList />} />
        <Route path="tags/new" element={<NewTag />} />
        <Route path="reports" element={<Reports />} />
        <Route path="analytics" element={<AnalyticsEditor />} />
        <Route path="moderation" element={<Moderation />} />
        <Route path="banners" element={<Banners />} />
      </Route>

      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="users" element={<Users />} />
        <Route path="users/:id/edit" element={<UserEditAdmin />} />
        <Route path="roles" element={<Roles />} />
        <Route path="permissions" element={<Permissions />} />
        <Route path="settings" element={<SystemSettings />} />
        <Route path="logs" element={<Logs />} />
        <Route path="backup" element={<Backup />} />
        <Route path="plugins" element={<Plugins />} />
        <Route path="themes" element={<Themes />} />
        <Route path="cache" element={<Cache />} />
        <Route path="email" element={<EmailSettings />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default Router;
