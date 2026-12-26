import { useState } from "react";
import DashboardLayout from "../components/layout/DashboardLayout";
import PicturePicker from "../components/layout/PicturePicker";
import Alert from "../components/ui/Alert";
import { useAuth } from "../hooks/useAuth";
import { removeAvatar, updateProfile, uploadAvatar, uploadUrl } from "../api/profile";

export default function ProfilePage() {
  const { user, isAdmin, updateUser } = useAuth();
  const [name, setName] = useState(user.name);
  const [file, setFile] = useState(null);
  const [notice, setNotice] = useState(null);

  async function run(action, success) {
    setNotice(null);
    try {
      const data = await action();
      updateUser(data.user);
      setFile(null);
      setNotice({ type: "success", text: success });
    } catch (err) {
      setNotice({ type: "error", text: err.message });
    }
  }

  return (
    <DashboardLayout title="Edit Profile" subtitle={user.email}>
      <section>
        {notice && <Alert type={notice.type}>{notice.text}</Alert>}
        <div className="panel">
          <h2>Profile picture</h2>
          <PicturePicker file={file} onChange={setFile} current={user.avatar_path ? uploadUrl(user.avatar_path) : ""} />
          <div className="form-actions">
            <button type="button" className="btn-add" disabled={!file} onClick={() => run(() => uploadAvatar(file), "Profile picture updated")}>
              Upload
            </button>
            {user.avatar_path && (
              <button type="button" className="btn-cancel" onClick={() => run(removeAvatar, "Profile picture removed")}>Remove</button>
            )}
          </div>
        </div>
        {!isAdmin && (
          <form className="panel" onSubmit={(e) => { e.preventDefault(); run(() => updateProfile(name), "Name saved"); }}>
            <div className="form-field">
              <label htmlFor="profile-name">Full name</label>
              <input id="profile-name" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="form-actions"><button type="submit" className="btn-add">Save</button></div>
          </form>
        )}
      </section>
    </DashboardLayout>
  );
}
