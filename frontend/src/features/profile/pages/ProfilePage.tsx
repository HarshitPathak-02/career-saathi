import {
    useMeQuery,
    useUpdateProfileMutation,
} from "../../auth/api/authApi";

import { ResumeSkillsCard } from "../../resume";

import {
    useGetWorkspaceQuery,
} from "../../workspace/api/workspaceApi";

import ProfileHero from "../components/ProfileHero";
import ProfileAvatar from "../components/ProfileAvatar";
import UpdateProfileForm from "../form/UpdateProfileForm";
import AccountInformationCard from "../components/AccountInformationCard";
import { showSuccess, showError } from "../../../shared/lib/toast";
import { getApiErrorMessage } from "../../../shared/lib/getApiErrorMessage";
import type { UpdateProfileDto } from "../../auth/types/auth.types";
import { Download, ExternalLink, Smartphone } from "lucide-react";
import { MOBILE_APP_RELEASE_URL } from "../../../shared/constants/appLinks";

export default function ProfilePage() {

    const {
        data,
        isLoading,
        isError,
        refetch,
    } = useMeQuery();

    const [
        updateProfile,
        {
            isLoading: isUpdating,
        },
    ] = useUpdateProfileMutation();

    const {
        data: workspaceData,
    } = useGetWorkspaceQuery();

    const careerJourneyId =
        workspaceData?.data.careerJourney.id;

    if (isLoading) {
        return (
            <div className="min-h-screen bg-slate-50">
                Loading...
            </div>
        );
    }

    if (isError || !data?.data) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center">
                <button
                    onClick={() => refetch()}
                >
                    Retry
                </button>
            </div>
        );
    }

    const user = data.data;

    const handleUpdateProfile = async (values: UpdateProfileDto) => {
        try {
            const res = await updateProfile(values).unwrap();
            showSuccess(res.message || "Profile updated successfully.");
        } catch (error) {
            showError(getApiErrorMessage(error));
        }
    };

    return (

        <div className="min-h-screen bg-slate-50">

            <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">

                <ProfileHero />

                <div className="mt-8 grid gap-6 lg:grid-cols-[280px_1fr]">

                    <ProfileAvatar
                        user={user}
                    />

                    <UpdateProfileForm
                        user={user}
                        loading={isUpdating}
                        onSubmit={handleUpdateProfile}
                    />

                </div>

                <AccountInformationCard
                    user={user}
                />

                {careerJourneyId && (
                    <ResumeSkillsCard
                        careerJourneyId={
                            careerJourneyId
                        }
                    />
                )}

                <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-start gap-3.5">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 border border-blue-200">
                                <Smartphone size={20} />
                            </div>
                            <div>
                                <h2 className="text-base font-bold text-slate-900">
                                    CareerSaathi Mobile Companion
                                </h2>
                                <p className="mt-1 text-sm text-slate-600">
                                    Check your roadmaps, daily tasks, streaks, and voice interviews on your fingertips.
                                </p>
                            </div>
                        </div>

                        <a
                            href={MOBILE_APP_RELEASE_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-slate-800"
                        >
                            <Download size={14} />
                            <span>Download Mobile App</span>
                            <ExternalLink size={13} />
                        </a>
                    </div>
                </section>

            </div>

        </div>

    );

}