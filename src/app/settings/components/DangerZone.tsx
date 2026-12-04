"use client";

import { useState } from "react";
import DeleteAccountModal from "@/components/DeleteAccountModal";
import { deleteAccount as deleteAccountRequest, revokeAllSessions as revokeAllSessionsRequest } from "@/lib/auth";

interface DangerZoneProps {
  loggedIn: boolean;
}

export default function DangerZone({ loggedIn }: DangerZoneProps) {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [revokingSessions, setRevokingSessions] = useState(false);
  const [sessionMessage, setSessionMessage] = useState("");

  async function revokeAllSessions() {
    if (!loggedIn || revokingSessions) return;

    const confirmed = window.confirm(
      "This will invalidate every login session for this account, including this browser. All devices using this account will be logged out. For shared Test/Dev accounts, this affects every user of that account. Continue?"
    );
    if (!confirmed) return;

    setRevokingSessions(true);
    setSessionMessage("");
    try {
      const success = await revokeAllSessionsRequest();
      if (!success) {
        setSessionMessage("Could not invalidate the login sessions.");
        return;
      }
      window.location.href = "/";
    } catch (error) {
      console.error(error);
      setSessionMessage("The server could not invalidate the login sessions.");
    } finally {
      setRevokingSessions(false);
    }
  }

  async function deleteAccount() {
    const success = await deleteAccountRequest();
    if (!success) throw new Error("Failed to delete account.");
    window.location.href = "/";
  }

  return (
    <>
      <section className="rounded-3xl border border-red-500/30 bg-red-500/5 p-6 backdrop-blur-xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-red-300/50">
          Danger Zone
        </p>

        <div className="mt-6">
          <h2 className="text-2xl font-bold text-red-300">Login Sessions</h2>
          <p className="mt-3 max-w-2xl text-white/50">
            Invalidate every active login session for this account, including this browser. All devices using this account will need to log in again. For shared Test/Dev accounts, this also affects every other user of that account.
          </p>
          <button
            type="button"
            disabled={!loggedIn || revokingSessions}
            onClick={revokeAllSessions}
            className="mt-5 rounded-xl bg-red-500/20 px-5 py-3 font-semibold text-red-300 transition hover:bg-red-500/30 disabled:cursor-not-allowed disabled:bg-neutral-800 disabled:text-neutral-500"
          >
            {revokingSessions ? "Invalidating sessions..." : "Invalidate All Login Sessions"}
          </button>
          {sessionMessage && (
            <div role="alert" className="mt-4 rounded-2xl border border-red-500/20 bg-red-500/10 p-4 text-center text-red-300">
              {sessionMessage}
            </div>
          )}
        </div>

        <h2 className="mt-6 text-2xl font-bold text-red-300">Delete Account</h2>
        <p className="mt-3 max-w-2xl text-white/50">
          Permanently delete your Misfitz Statz account and all linked player associations. Account flags such as suspensions are retained.
        </p>
        <button
          type="button"
          disabled={!loggedIn}
          onClick={() => { if (loggedIn) setShowDeleteModal(true); }}
          className="mt-5 rounded-xl bg-red-500/20 px-5 py-3 font-semibold text-red-300 transition hover:bg-red-500/30 disabled:cursor-not-allowed disabled:bg-neutral-800 disabled:text-neutral-500"
        >
          Delete Misfitz Statz Account
        </button>
        {!loggedIn && (
          <p className="mt-2 text-xs text-white/40">You must be logged in to delete your account.</p>
        )}
      </section>

      <DeleteAccountModal
        open={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onDelete={deleteAccount}
      />
    </>
  );
}
