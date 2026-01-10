import React from "react";

const Profile = () => {
  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold">Profile</h1>

      <div className="mt-4 rounded-xl border border-base-300 p-4">
        <p className="text-sm opacity-70">This is a dummy profile page.</p>

        <div className="mt-3 space-y-2">
          <div>
            <span className="font-medium">Name:</span> Dummy User
          </div>
          <div>
            <span className="font-medium">Email:</span> dummy@email.com
          </div>
          <div>
            <span className="font-medium">Role:</span> User
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
