export default function Profile() {
  return (
    <div className="space-y-4 max-w-md">
      <input placeholder="Name" className="input" />
      <input placeholder="Email" className="input" />
      <button className="btn-primary">Update Profile</button>
    </div>
  );
}