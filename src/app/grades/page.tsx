import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { grades, type Grade } from '@/lib/data';

function calculateGpa(grades: Grade[]): string {
  const gradePointMap: { [key: string]: number } = {
    'A': 4.0, 'A-': 3.7, 'B+': 3.3, 'B': 3.0, 'B-': 2.7,
    'C+': 2.3, 'C': 2.0, 'C-': 1.7, 'D+': 1.3, 'D': 1.0, 'F': 0.0,
  };

  let totalPoints = 0;
  let totalCredits = 0;

  grades.forEach(g => {
    if (gradePointMap[g.grade] !== undefined) {
      totalPoints += gradePointMap[g.grade] * g.credits;
      totalCredits += g.credits;
    }
  });

  if (totalCredits === 0) return 'N/A';
  
  return (totalPoints / totalCredits).toFixed(2);
}

function getGradeBadgeVariant(grade: string): 'default' | 'secondary' | 'destructive' | 'outline' {
    if (grade.startsWith('A')) return 'default';
    if (grade.startsWith('B')) return 'secondary';
    if (grade.startsWith('C')) return 'outline';
    return 'destructive';
}

export default function GradesPage() {
  const gpa = calculateGpa(grades);
  
  return (
    <div className="grid flex-1 items-start gap-4 md:gap-8 lg:grid-cols-3">
        <div className="grid auto-rows-max items-start gap-4 lg:col-span-2">
            <Card>
                <CardHeader>
                    <CardTitle>Gradebook</CardTitle>
                    <CardDescription>
                        View your grades and track your academic progress for the current semester.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Course</TableHead>
                                <TableHead className="hidden sm:table-cell">Instructor</TableHead>
                                <TableHead className="hidden sm:table-cell text-center">Credits</TableHead>
                                <TableHead className="text-right">Grade</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {grades.map((g: Grade) => (
                                <TableRow key={g.courseId}>
                                    <TableCell className="font-medium">{g.courseName}</TableCell>
                                    <TableCell className="hidden sm:table-cell">{g.instructor}</TableCell>
                                    <TableCell className="hidden sm:table-cell text-center">{g.credits}</TableCell>
                                    <TableCell className="text-right">
                                        <Badge variant={getGradeBadgeVariant(g.grade)}>{g.grade}</Badge>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
        <div className="grid auto-rows-max items-start gap-4">
            <Card>
                <CardHeader>
                    <CardTitle>Academic Summary</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-4">
                        <div className="flex items-center justify-between">
                            <span className="text-muted-foreground">Overall GPA</span>
                            <span className="font-bold text-2xl text-primary">{gpa}</span>
                        </div>
                         <div className="flex items-center justify-between">
                            <span className="text-muted-foreground">Total Credits</span>
                            <span className="font-semibold">{grades.reduce((acc, g) => acc + g.credits, 0)}</span>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
