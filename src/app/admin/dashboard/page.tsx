import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Users, BookCopy, DollarSign } from "lucide-react";

export default function AdminDashboardPage() {
    const stats = [
        { title: "Total Revenue", value: "$45,231.89", icon: <DollarSign />, description: "+20.1% from last month" },
        { title: "Active Users", value: "+2350", icon: <Users />, description: "+180.1% from last month" },
        { title: "Courses Sold", value: "+12,234", icon: <BookCopy />, description: "+19% from last month" },
        { title: "Enrollment Rate", value: "89%", icon: <BarChart />, description: "+2% from last month" },
    ];

    return (
        <div className="container mx-auto px-4 py-8 space-y-8">
            <div>
                <h1 className="text-3xl font-bold font-headline">Admin Dashboard</h1>
                <p className="text-muted-foreground">Welcome to the control center. Manage your platform with ease.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat, index) => (
                    <Card key={index}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                            <div className="text-muted-foreground">{stat.icon}</div>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stat.value}</div>
                            <p className="text-xs text-muted-foreground">{stat.description}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>

             <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle>Recent Enrollments</CardTitle>
                        <CardDescription>A list of the latest user enrollments.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {/* Placeholder for recent enrollments table or list */}
                        <p className="text-muted-foreground text-center py-8">No recent enrollments to display.</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Platform Health</CardTitle>
                         <CardDescription>An overview of system status.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex justify-between items-center">
                            <span className="font-medium">API Status</span>
                            <span className="text-green-500 font-semibold">Operational</span>
                        </div>
                         <div className="flex justify-between items-center">
                            <span className="font-medium">Database</span>
                            <span className="text-green-500 font-semibold">Connected</span>
                        </div>
                         <div className="flex justify-between items-center">
                            <span className="font-medium">Storage</span>
                            <span className="text-green-500 font-semibold">Online</span>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
