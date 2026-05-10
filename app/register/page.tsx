"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import API from "../../services/api";
import toast from "react-hot-toast";

type UserType = "student" | "teacher";

type FormData = {
	first_name: string;
	last_name: string;
	email: string;
	phone_number: string;
	password: string;
	confirmPassword: string;
	school: string;
	subject: string;
};

type InputFieldProps = {
	label: string;
	name: keyof FormData;
	type?: string;
	placeholder: string;
	value: string;
	onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

function InputField({
	label,
	name,
	type = "text",
	placeholder,
	value,
	onChange,
}: InputFieldProps) {
	return (
		<div className="space-y-2">
			<label
				htmlFor={name}
				className="text-sm font-medium text-gray-700"
			>
				{label}
			</label>

			<input
				id={name}
				type={type}
				name={name}
				placeholder={placeholder}
				value={value}
				onChange={onChange}
				className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition-all duration-200 focus:border-gray-400 focus:ring-2 focus:ring-gray-100"
			/>
		</div>
	);
}

export default function RegisterPage() {
	const router = useRouter();

	const [activeTab, setActiveTab] =
		useState<UserType>("student");

	const [loading, setLoading] = useState(false);

	const [error, setError] = useState("");

	const [formData, setFormData] = useState<FormData>({
		first_name: "",
		last_name: "",
		email: "",
		phone_number: "",
		password: "",
		confirmPassword: "",
		school: "",
		subject: "",
	});

	const handleChange = (
		e: React.ChangeEvent<HTMLInputElement>
	) => {
		setFormData({
			...formData,
			[e.target.name]: e.target.value,
		});
	};

	// VALIDATION
	const validateForm = () => {
		if (!formData.first_name.trim()) {
			toast.error("First name is required");
			return false;
		}
		if (!formData.last_name.trim()) {
			toast.error("Last name is required");
			return false;
		}

		if (!formData.email.trim()) {
			toast.error("Email is required");
			return false;
		}

		const emailRegex =
			/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

		if (!emailRegex.test(formData.email)) {
			toast.error("Enter a valid email address");
			return false;
		}

		if (formData.password.length < 6) {
			toast.error(
				"Password must be at least 6 characters"
			);

			if (formData.password !== formData.confirmPassword) {
				toast.error("Passwords do not match");
				return false;
			}

			if (!formData.confirmPassword.trim()) {
				toast.error("Please confirm your password");
				return false;
			}

			return false;
		}

		if (
			activeTab === "student" &&
			!formData.school.trim()
		) {
			toast.error("School is required");
			return false;
		}

		if (
			activeTab === "teacher" &&
			!formData.subject.trim()
		) {
			toast.error("Subject is required");
			return false;
		}

		return true;
	};

	// SUBMIT
	const handleSubmit = async () => {
		if (!validateForm()) return;
		try {
			setLoading(true);
			setError("");

			const { confirmPassword, ...rest } = formData;

			const payload = {
				...rest,
				user_type: activeTab,
			};

			const response = await API.post(
				"/accounts/register/",
				payload
			);

			localStorage.setItem(
				"user",
				JSON.stringify(response.data.user)
			);

			router.push("/profile");
		} catch (err: any) {
			if (err.response?.data) {
				setError(JSON.stringify(err.response.data));
			} else {
				setError("Something went wrong");
			}
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-10">
			<div className="w-full max-w-lg bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
				{/* Header */}
				<div className="mb-8 text-center">
					<h1 className="text-3xl font-semibold text-gray-900">
						Create Account
					</h1>
					<p className="mt-2 text-sm text-gray-500">
						Register as a student or teacher
					</p>
				</div>

				{/* Tabs */}
				<div className="flex bg-gray-100 rounded-xl p-1 mb-6">
					{(["student", "teacher"] as UserType[]).map(
						(tab) => (
							<button
								key={tab}
								onClick={() => setActiveTab(tab)}
								className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${activeTab === tab
									? "bg-white shadow-sm text-gray-900"
									: "text-gray-500 hover:text-gray-700"
									}`}
							>
								{tab.charAt(0).toUpperCase() +
									tab.slice(1)}
							</button>
						)
					)}
				</div>

				{/* Error */}
				{error && (
					<div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
						{error}
					</div>
				)}

				{/* Form */}
				<div className="space-y-5">
					<div className="flex flex-row gap-4">

						<InputField
							label="First Name"
							name="first_name"
							placeholder="Enter your first name"
							value={formData.first_name}
							onChange={handleChange}
						/>
						<InputField
							label="Last Name"
							name="last_name"
							placeholder="Enter your last name"
							value={formData.last_name}
							onChange={handleChange}
						/>
					</div>

					<InputField
						label="Email"
						name="email"
						type="email"
						placeholder="Enter your email"
						value={formData.email}
						onChange={handleChange}
					/>
					<InputField
						label="Phone Number"
						name="phone_number"
						placeholder="Enter your phone number"
						value={formData.phone_number}
						onChange={handleChange}
					/>

					<div className="flex flex-row gap-4">

						<InputField
							label="Password"
							name="password"
							type="password"
							placeholder="Enter your password"
							value={formData.password}
							onChange={handleChange}
						/>

						<InputField
							label="Confirm Password"
							name="confirmPassword"
							type="password"
							placeholder="Confirm your password"
							value={formData.confirmPassword}
							onChange={handleChange}
						/>
					</div>

					{activeTab === "student" && (
						<InputField
							label="School"
							name="school"
							placeholder="Enter your school"
							value={formData.school}
							onChange={handleChange}
						/>
					)}

					{activeTab === "teacher" && (
						<InputField
							label="Subject"
							name="subject"
							placeholder="Enter your subject"
							value={formData.subject}
							onChange={handleChange}
						/>
					)}

					{/* Submit Button */}
					<button
						onClick={handleSubmit}
						disabled={loading}
						className="w-full rounded-xl bg-gray-900 py-3 text-sm font-medium text-white transition-all duration-200 hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-70"
					>
						{loading
							? "Creating account..."
							: "Register"}
					</button>
				</div>
			</div>
		</div>
	);
}