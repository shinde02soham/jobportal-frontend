
import { useState, useEffect } from "react";
import "./Profile.css";

function Profile() {
  const [profile, setProfile] = useState({
    user: {},
    profile: {},
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://job-PORTAL-BACKEND-PRODUCTION-F1E3B79F.UP.RAILWAY.APP/jobportal/api/users/me/", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("access")}`,
      },
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Profile load failed");
        }
        return res.json();
      })
      .then((data) => {
        setProfile(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load profile");
        setLoading(false);
      });
  }, []);

  const handleUpdate = async () => {
    try {
      const response = await fetch(
        "https://job-PORTAL-BACKEND-PRODUCTION-F1E3B79F.UP.RAILWAY.APP/jobportal/api/users/me/",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("access")}`,
          },
          body: JSON.stringify({
            name: profile.user.name,
            phone: profile.user.phone,
          }),
        }
      );

      const data = await response.text();

      if (response.ok) {
        alert("Profile Updated Successfully");
      } else {
        alert("Update Failed: " + data);
      }
    } catch (error) {
      alert(error.message);
    }
  };

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>{error}</h2>;

  return (
    <div className="profile-page">
      <div className="profile-box">

        <h2>Profile</h2>

        <input
          value={profile.user?.name || ""}
          placeholder="Name"
          onChange={(e) =>
            setProfile({
              ...profile,
              user: {
                ...profile.user,
                name: e.target.value,
              },
            })
          }
        />

        <input
          value={profile.user?.email || ""}
          placeholder="Email"
          onChange={(e) =>
            setProfile({
              ...profile,
              user: {
                ...profile.user,
                email: e.target.value,
              },
            })
          }
        />

        <input
          value={profile.user?.phone || ""}
          placeholder="Phone"
          onChange={(e) =>
            setProfile({
              ...profile,
              user: {
                ...profile.user,
                phone: e.target.value,
              },
            })
          }
        />

        <button onClick={handleUpdate}>
          Update Profile
        </button>

      </div>
    </div>
  );
}

export default Profile;
