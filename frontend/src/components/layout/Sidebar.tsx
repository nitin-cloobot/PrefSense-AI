/**
 * Sidebar component for the application
 */
import ChatSidebar from '@components/chat/ChatSidebar';
import '@styles/components/Sidebar.css';

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <ChatSidebar />
    </aside>
  );
};

export default Sidebar;
