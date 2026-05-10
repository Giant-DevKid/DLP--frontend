"use client";

import { useEffect, useState } from "react";

type User = {
	first_name: string;
	last_name: string;
	email: string;
	phone_number: string;
	user_type: string;
	school?: string;
	subject?: string;
};

function InfoRow({
	label,
	value,
}: {
	label: string;
	value: string;
}) {
	return (
		<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between py-3 border-b border-gray-100 last:border-none">
			<span className="text-sm font-medium text-gray-500">{label}</span>
			<span className="text-sm text-gray-900 mt-1 sm:mt-0">{value}</span>
		</div>
	);
}

export default function ProfilePage() {
	const [user, setUser] = useState<User | null>(null);

	useEffect(() => {
		const storedUser = localStorage.getItem("user");

		if (storedUser) {
			setUser(JSON.parse(storedUser));
		}
	}, []);

	if (!user) {
		return (
			<div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
				<div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-10 text-center max-w-md w-full">
					<div className="w-16 h-16 mx-auto rounded-full bg-gray-100 flex items-center justify-center text-2xl">
						👤
					</div>
					<h2 className="mt-4 text-xl font-semibold text-gray-900">
						No User Found
					</h2>
					<p className="mt-2 text-sm text-gray-500">
						We couldn’t find any profile information in local storage.
					</p>
				</div>
			</div>
		);
	}

	const full_name = `${user.first_name } ${user.last_name}`
	const initials = full_name
		?.split(" ")
		.map((name) => name[0])
		.join("")
		.slice(0, 2)
		.toUpperCase();

	
	return (
		<div className="min-h-screen bg-gray-50 py-10 px-4">
			<div className="max-w-2xl mx-auto">
				<div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-300">

					{/* Header */}
					<div className="px-8 py-8 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center gap-5">
						<div className="w-20 h-20 rounded-full bg-gray-900 text-white flex items-center justify-center text-2xl font-semibold">
							{initials}
						</div>

						<div className="flex-1">
							<h1 className="text-2xl font-semibold text-gray-900">
								{user.first_name} {user.last_name}
							</h1>
							<p className="text-gray-500 mt-1">{user.email}</p>

							<span className="inline-flex mt-3 px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
								{user.user_type}
							</span>
						</div>
					</div>

					{/* Info Section */}
					<div className="px-8 py-6">
						<h2 className="text-lg font-medium text-gray-900 mb-4">
							Profile Information
						</h2>

						<div className="space-y-1">
							<InfoRow label="Full Name" value={full_name} />
							<InfoRow label="Email Address" value={user.email} />
							<InfoRow label="Phone Number" value={user.phone_number} />
							<InfoRow label="User Type" value={user.user_type} />

							{user.school && (
								<InfoRow label="School" value={user.school} />
							)}

							{user.subject && (
								<InfoRow label="Subject" value={user.subject} />
							)}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}