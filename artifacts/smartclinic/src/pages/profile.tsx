import { User, Mail, Phone, MapPin, Calendar, Activity, Shield } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export default function Profile() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Patient Profile</h1>
        <p className="text-muted-foreground mt-1">Manage your personal information and settings.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <Card className="border-border shadow-sm text-center">
            <CardContent className="pt-8 pb-6">
              <Avatar className="h-32 w-32 mx-auto mb-4 border-4 border-primary/10">
                <AvatarFallback className="bg-primary/10 text-primary text-4xl">AS</AvatarFallback>
              </Avatar>
              <h2 className="text-2xl font-bold text-foreground">Abdullah Saleh</h2>
              <p className="text-muted-foreground font-medium mb-6">Patient ID: #SC-9482</p>
              <Button className="w-full" variant="outline">Edit Profile</Button>
            </CardContent>
          </Card>

          <Card className="border-border shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-3 text-sm">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span className="font-medium text-foreground">abdullah.s@example.com</span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span className="font-medium text-foreground">+92 300 1234567</span>
              </div>
              <div className="flex items-start space-x-3 text-sm">
                <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                <span className="font-medium text-foreground">124 Block D, Model Town,<br/>Lahore, Pakistan</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <Card className="border-border shadow-sm">
            <CardHeader>
              <CardTitle>Personal Details</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Full Name</p>
                  <p className="font-medium">Abdullah Saleh</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Date of Birth</p>
                  <p className="font-medium flex items-center">
                    <Calendar className="h-4 w-4 mr-2 text-muted-foreground" />
                    14 March 1990 (34 years)
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Gender</p>
                  <p className="font-medium">Male</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Blood Group</p>
                  <p className="font-medium flex items-center">
                    <Activity className="h-4 w-4 mr-2 text-red-500" />
                    O Positive (O+)
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border shadow-sm">
            <CardHeader>
              <CardTitle>Emergency Contact</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Name</p>
                  <p className="font-medium">Fatima Saleh</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Relationship</p>
                  <p className="font-medium">Spouse</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Phone Number</p>
                  <p className="font-medium">+92 300 7654321</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border shadow-sm bg-primary/5 border-primary/20">
            <CardContent className="p-6 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Shield className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-primary-900">Privacy & Security</h4>
                  <p className="text-sm text-muted-foreground">Manage your password and security settings</p>
                </div>
              </div>
              <Button variant="outline" className="bg-white">Manage</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
