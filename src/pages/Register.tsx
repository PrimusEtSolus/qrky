import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { UserPlus, CheckCircle } from "lucide-react";
import Header from "@/components/Header";
import NavBar from "@/components/NavBar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";

const registerSchema = z.object({
  fullName: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().trim().email("Invalid email address").max(255),
  phoneNumber: z.string().trim().min(10, "Phone number must be at least 10 digits").max(20),
  position: z.string().trim().min(2, "Position is required").max(100),
  department: z.string().min(1, "Please select a department"),
});

type RegisterFormData = z.infer<typeof registerSchema>;

const Register = () => {
  const [showSuccess, setShowSuccess] = useState(false);
  const [registeredMember, setRegisteredMember] = useState<{
    name: string;
    memberId: string;
    qrCode: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const department = watch("department");

  const onSubmit = async (data: RegisterFormData) => {
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      // Generate mock member ID and QR code
      const memberId = Math.floor(100000 + Math.random() * 900000).toString();
      const qrCodeData = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=MEMBER-${memberId}`;
      
      setRegisteredMember({
        name: data.fullName,
        memberId: memberId,
        qrCode: qrCodeData,
      });
      
      setShowSuccess(true);
      toast.success("Member registered successfully!");
      reset();
    } catch (error) {
      toast.error("Registration failed. Please try again.");
    }
  };

  const handleNewRegistration = () => {
    setShowSuccess(false);
    setRegisteredMember(null);
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <Header />
      
      <div className="p-4 max-w-md mx-auto">
        <h2 className="text-lg font-semibold text-foreground mb-6">Register Member</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-lg shadow-sm p-4 space-y-4">
          {/* Full Name */}
          <div className="space-y-1">
            <Label htmlFor="fullName" className="text-sm text-gray-600">
              Full Name
            </Label>
            <Input
              id="fullName"
              {...register("fullName")}
              placeholder="Enter full name"
              className="h-11"
            />
            {errors.fullName && (
              <p className="text-xs text-destructive">{errors.fullName.message}</p>
            )}
          </div>

          {/* Email */}
          <div className="space-y-1">
            <Label htmlFor="email" className="text-sm text-gray-600">
              Email
            </Label>
            <Input
              id="email"
              type="email"
              {...register("email")}
              placeholder="Enter email address"
              className="h-11"
            />
            {errors.email && (
              <p className="text-xs text-destructive">{errors.email.message}</p>
            )}
          </div>

          {/* Phone Number */}
          <div className="space-y-1">
            <Label htmlFor="phoneNumber" className="text-sm text-gray-600">
              Phone Number
            </Label>
            <Input
              id="phoneNumber"
              {...register("phoneNumber")}
              placeholder="Enter phone number"
              className="h-11"
            />
            {errors.phoneNumber && (
              <p className="text-xs text-destructive">{errors.phoneNumber.message}</p>
            )}
          </div>

          {/* Position */}
          <div className="space-y-1">
            <Label htmlFor="position" className="text-sm text-gray-600">
              Position
            </Label>
            <Input
              id="position"
              {...register("position")}
              placeholder="Enter position"
              className="h-11"
            />
            {errors.position && (
              <p className="text-xs text-destructive">{errors.position.message}</p>
            )}
          </div>

          {/* Department */}
          <div className="space-y-1">
            <Label htmlFor="department" className="text-sm text-gray-600">
              Department
            </Label>
            <Select
              value={department}
              onValueChange={(value) => setValue("department", value)}
            >
              <SelectTrigger className="h-11 bg-white">
                <SelectValue placeholder="Select Department" />
              </SelectTrigger>
              <SelectContent className="bg-white z-50">
                <SelectItem value="kitchen">Kitchen</SelectItem>
                <SelectItem value="service">Service</SelectItem>
                <SelectItem value="management">Management</SelectItem>
                <SelectItem value="maintenance">Maintenance</SelectItem>
              </SelectContent>
            </Select>
            {errors.department && (
              <p className="text-xs text-destructive">{errors.department.message}</p>
            )}
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full h-11 bg-primary hover:bg-primary/90 mt-6"
          >
            <UserPlus className="w-5 h-5 mr-2" />
            {isSubmitting ? "Registering..." : "Register Member"}
          </Button>
        </form>
      </div>

      <NavBar />

      {/* Success Dialog */}
      <Dialog open={showSuccess} onOpenChange={setShowSuccess}>
        <DialogContent className="max-w-sm bg-white">
          <DialogHeader>
            <div className="flex items-center justify-center mb-4">
              <div className="w-28 h-28 rounded-full bg-primary flex items-center justify-center shadow-md">
                <span className="text-white text-4xl font-bold">
                  {registeredMember?.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                </span>
              </div>
            </div>
            <DialogTitle className="text-center text-2xl">
              {registeredMember?.name}
            </DialogTitle>
            <DialogDescription className="text-center space-y-1">
              <p className="text-foreground font-medium">
                Member ID: {registeredMember?.memberId}
              </p>
              <p className="text-sm text-muted-foreground">
                Login Details: sent via email
              </p>
            </DialogDescription>
          </DialogHeader>

          {/* QR Code */}
          {registeredMember && (
            <div className="bg-gray-200 rounded-2xl p-4 shadow-lg border border-gray-300">
              <img
                src={registeredMember.qrCode}
                alt="Member QR Code"
                className="w-full rounded-lg"
              />
            </div>
          )}

          <Button
            onClick={handleNewRegistration}
            className="w-full bg-primary hover:bg-primary/90 mt-4"
          >
            <UserPlus className="w-5 h-5 mr-2" />
            New Register Member
          </Button>
        </DialogContent>
      </Dialog>

      {/* Success Toast Overlay */}
      {showSuccess && (
        <div className="fixed inset-0 flex items-center justify-center z-40 pointer-events-none">
          <div className="bg-[#ECF4FF] border border-gray-200 rounded-2xl shadow-2xl p-6 flex items-center gap-3 animate-in fade-in zoom-in duration-300">
            <CheckCircle className="w-12 h-12 text-green-600" />
            <p className="text-xl font-bold text-green-700">
              Registration Successful.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Register;
