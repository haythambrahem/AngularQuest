package com.angularquest.backend.config;

import com.angularquest.backend.model.entity.*;
import com.angularquest.backend.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

@Component
public class DataSeeder implements CommandLineRunner {
    
    private final UserRepository userRepository;
    private final LessonRepository lessonRepository;
    private final ExerciseRepository exerciseRepository;
    private final AchievementRepository achievementRepository;
    private final PasswordEncoder passwordEncoder;
    
    public DataSeeder(UserRepository userRepository,
                      LessonRepository lessonRepository,
                      ExerciseRepository exerciseRepository,
                      AchievementRepository achievementRepository,
                      PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.lessonRepository = lessonRepository;
        this.exerciseRepository = exerciseRepository;
        this.achievementRepository = achievementRepository;
        this.passwordEncoder = passwordEncoder;
    }
    
    @Override
    public void run(String... args) throws Exception {
        // Vérifier si les données existent déjà
        if (userRepository.count() > 0) {
            System.out.println("✅ Database already seeded. Skipping...");
            return;
        }
        
        System.out.println("🌱 Seeding database with initial data...");
        
        seedUsers();
        seedAchievements();
        seedLessons();
        
        System.out.println("✅ Database seeding completed!");
    }
    
    private void seedUsers() {
        // Créer un utilisateur admin
        User admin = new User();
        admin.setUsername("admin");
        admin.setEmail("admin@angularquest.com");
        admin.setPassword(passwordEncoder.encode("admin123"));
        admin.setFirstName("Admin");
        admin.setLastName("User");
        admin.setRole(User.Role.ADMIN);
        admin.setLevel(10);
        admin.setTotalXp(1000);
        admin.setCurrentStreak(15);
        admin.setLongestStreak(30);
        admin.setHearts(5);
        admin.setIsActive(true);
        userRepository.save(admin);
        
        // Créer un utilisateur test
        User testUser = new User();
        testUser.setUsername("student");
        testUser.setEmail("student@angularquest.com");
        testUser.setPassword(passwordEncoder.encode("student123"));
        testUser.setFirstName("John");
        testUser.setLastName("Doe");
        testUser.setRole(User.Role.USER);
        testUser.setLevel(3);
        testUser.setTotalXp(250);
        testUser.setCurrentStreak(5);
        testUser.setLongestStreak(10);
        testUser.setHearts(5);
        testUser.setIsActive(true);
        userRepository.save(testUser);
        
        System.out.println("✅ Users seeded: admin, student");
    }
    
    private void seedAchievements() {
        List<Achievement> achievements = new ArrayList<>();
        
        Achievement first = new Achievement();
        first.setCode("FIRST_LESSON");
        first.setTitle("First Steps");
        first.setDescription("Complete your first lesson");
        first.setTier(Achievement.Tier.BRONZE);
        first.setPoints(100);
        first.setIsSecret(false);
        achievements.add(first);
        
        Achievement streak7 = new Achievement();
        streak7.setCode("STREAK_7");
        streak7.setTitle("Week Warrior");
        streak7.setDescription("Maintain a 7-day streak");
        streak7.setTier(Achievement.Tier.SILVER);
        streak7.setPoints(250);
        streak7.setIsSecret(false);
        achievements.add(streak7);
        
        Achievement perfectScore = new Achievement();
        perfectScore.setCode("PERFECT_SCORE");
        perfectScore.setTitle("Perfectionist");
        perfectScore.setDescription("Complete a lesson with 100% score");
        perfectScore.setTier(Achievement.Tier.GOLD);
        perfectScore.setPoints(500);
        perfectScore.setIsSecret(false);
        achievements.add(perfectScore);
        
        Achievement speedRunner = new Achievement();
        speedRunner.setCode("SPEED_RUNNER");
        speedRunner.setTitle("Speed Demon");
        speedRunner.setDescription("Complete a lesson in under 5 minutes");
        speedRunner.setTier(Achievement.Tier.PLATINUM);
        speedRunner.setPoints(1000);
        speedRunner.setIsSecret(true);
        achievements.add(speedRunner);
        
        achievementRepository.saveAll(achievements);
        System.out.println("✅ Achievements seeded: " + achievements.size());
    }
    
    private void seedLessons() {
        // LESSON 1: Angular Basics
        Lesson lesson1 = createLesson(
            "Introduction to Angular",
            "Learn the fundamentals of Angular framework and its core concepts",
            1,
            Lesson.Difficulty.BEGINNER,
            Lesson.Category.BASICS,
            50,
            10
        );
        lesson1 = lessonRepository.save(lesson1);
        
        createExercise(
            lesson1,
            "What is Angular?",
            "Learn about Angular framework",
            1,
            Exercise.ExerciseType.MULTIPLE_CHOICE,
            "Angular is a ____ framework for building web applications.",
            "",
            "TypeScript-based",
            null,
            "Angular is built with TypeScript, which adds static typing to JavaScript.",
            10
        );
        
        createExercise(
            lesson1,
            "Create Your First Component",
            "Define a basic Angular component",
            2,
            Exercise.ExerciseType.CODE_COMPLETION,
            "Complete the @Component decorator below:",
            "@Component({\n  selector: 'app-hello',\n  template: '<h1>____</h1>'\n})\nexport class HelloComponent { }",
            "@Component({\n  selector: 'app-hello',\n  template: '<h1>Hello Angular!</h1>'\n})\nexport class HelloComponent { }",
            null,
            "Think about what you want to display in the template",
            15
        );
        
        createExercise(
            lesson1,
            "Component Properties",
            "Add a property to your component",
            3,
            Exercise.ExerciseType.CODE_FROM_SCRATCH,
            "Create a component property called 'title' with value 'AngularQuest'",
            "export class AppComponent {\n  // Add your property here\n}",
            "export class AppComponent {\n  title = 'AngularQuest';\n}",
            null,
            "Properties are defined inside the class body",
            15
        );
        
        // LESSON 2: Components Deep Dive
        Lesson lesson2 = createLesson(
            "Components and Templates",
            "Master Angular components, templates, and data binding",
            2,
            Lesson.Difficulty.BEGINNER,
            Lesson.Category.COMPONENTS,
            75,
            15
        );
        lesson2 = lessonRepository.save(lesson2);
        
        createExercise(
            lesson2,
            "Interpolation Syntax",
            "Display data in templates using interpolation",
            1,
            Exercise.ExerciseType.CODE_COMPLETION,
            "Display the 'username' property in the template:",
            "template: '<h2>Welcome, ____!</h2>'",
            "template: '<h2>Welcome, {{ username }}!</h2>'",
            null,
            "Use double curly braces {{ }} for interpolation",
            15
        );
        
        createExercise(
            lesson2,
            "Property Binding",
            "Bind component properties to DOM properties",
            2,
            Exercise.ExerciseType.CODE_FROM_SCRATCH,
            "Bind the 'imageUrl' property to an img element's src:",
            "<img>",
            "<img [src]=\"imageUrl\">",
            null,
            "Property binding uses square brackets []",
            20
        );
        
        createExercise(
            lesson2,
            "Event Binding",
            "Handle user events in Angular",
            3,
            Exercise.ExerciseType.CODE_COMPLETION,
            "Add a click event to call the onClick() method:",
            "<button>Click me</button>",
            "<button (click)=\"onClick()\">Click me</button>",
            null,
            "Event binding uses parentheses ()",
            20
        );
        
        // LESSON 3: Directives
        Lesson lesson3 = createLesson(
            "Angular Directives",
            "Learn about structural and attribute directives",
            3,
            Lesson.Difficulty.INTERMEDIATE,
            Lesson.Category.DIRECTIVES,
            100,
            20
        );
        lesson3 = lessonRepository.save(lesson3);
        
        createExercise(
            lesson3,
            "ngIf Directive",
            "Conditionally display elements",
            1,
            Exercise.ExerciseType.CODE_COMPLETION,
            "Show a div only when 'isLoggedIn' is true:",
            "<div>Welcome!</div>",
            "<div *ngIf=\"isLoggedIn\">Welcome!</div>",
            null,
            "Use *ngIf with your condition",
            20
        );
        
        createExercise(
            lesson3,
            "ngFor Directive",
            "Loop through arrays in templates",
            2,
            Exercise.ExerciseType.CODE_FROM_SCRATCH,
            "Display a list of users using *ngFor:",
            "<ul>\n  <li>{{ user.name }}</li>\n</ul>",
            "<ul>\n  <li *ngFor=\"let user of users\">{{ user.name }}</li>\n</ul>",
            null,
            "Use 'let item of array' syntax",
            25
        );
        
        createExercise(
            lesson3,
            "ngClass Directive",
            "Apply CSS classes dynamically",
            3,
            Exercise.ExerciseType.CODE_COMPLETION,
            "Add 'active' class when isActive is true:",
            "<div>Content</div>",
            "<div [ngClass]=\"{'active': isActive}\">Content</div>",
            null,
            "Use [ngClass] with an object",
            25
        );
        
        // LESSON 4: Services and Dependency Injection
        Lesson lesson4 = createLesson(
            "Services & Dependency Injection",
            "Create and inject services in Angular",
            4,
            Lesson.Difficulty.INTERMEDIATE,
            Lesson.Category.SERVICES,
            125,
            25
        );
        lesson4 = lessonRepository.save(lesson4);
        
        createExercise(
            lesson4,
            "Create a Service",
            "Define an Angular service",
            1,
            Exercise.ExerciseType.CODE_COMPLETION,
            "Create a UserService with @Injectable decorator:",
            "@____({\n  providedIn: 'root'\n})\nexport class UserService { }",
            "@Injectable({\n  providedIn: 'root'\n})\nexport class UserService { }",
            null,
            "Services need the @Injectable decorator",
            25
        );
        
        createExercise(
            lesson4,
            "Inject a Service",
            "Use dependency injection in a component",
            2,
            Exercise.ExerciseType.CODE_FROM_SCRATCH,
            "Inject UserService into the constructor:",
            "export class AppComponent {\n  constructor(____) { }\n}",
            "export class AppComponent {\n  constructor(private userService: UserService) { }\n}",
            null,
            "Use constructor parameters for DI",
            30
        );
        
        createExercise(
            lesson4,
            "Service Method",
            "Create a method in the service",
            3,
            Exercise.ExerciseType.CODE_FROM_SCRATCH,
            "Add a getUsers() method that returns an array of users:",
            "export class UserService {\n  ____\n}",
            "export class UserService {\n  getUsers() {\n    return ['Alice', 'Bob', 'Charlie'];\n  }\n}",
            null,
            "Methods are functions inside the service class",
            30
        );
        
        // LESSON 5: Routing
        Lesson lesson5 = createLesson(
            "Angular Routing",
            "Navigate between views with Angular Router",
            5,
            Lesson.Difficulty.INTERMEDIATE,
            Lesson.Category.ROUTING,
            150,
            30
        );
        lesson5 = lessonRepository.save(lesson5);
        
        createExercise(
            lesson5,
            "Define Routes",
            "Create route configurations",
            1,
            Exercise.ExerciseType.CODE_COMPLETION,
            "Define a route for the HomeComponent:",
            "const routes: Routes = [\n  { path: 'home', ____ }\n];",
            "const routes: Routes = [\n  { path: 'home', component: HomeComponent }\n];",
            null,
            "Routes map paths to components",
            30
        );
        
        createExercise(
            lesson5,
            "Router Outlet",
            "Add router outlet to display routed components",
            2,
            Exercise.ExerciseType.CODE_FROM_SCRATCH,
            "Add the router outlet directive to your template:",
            "____",
            "<router-outlet></router-outlet>",
            null,
            "Router outlet is where routed components appear",
            35
        );
        
        createExercise(
            lesson5,
            "RouterLink",
            "Navigate using routerLink",
            3,
            Exercise.ExerciseType.CODE_COMPLETION,
            "Create a link to the '/about' route:",
            "<a>About</a>",
            "<a routerLink=\"/about\">About</a>",
            null,
            "Use routerLink directive for navigation",
            35
        );
        
        // LESSON 6: Forms
        Lesson lesson6 = createLesson(
            "Reactive Forms",
            "Build powerful forms with Angular Reactive Forms",
            6,
            Lesson.Difficulty.ADVANCED,
            Lesson.Category.FORMS,
            200,
            35
        );
        lesson6 = lessonRepository.save(lesson6);
        
        createExercise(
            lesson6,
            "Create Form Group",
            "Initialize a reactive form",
            1,
            Exercise.ExerciseType.CODE_FROM_SCRATCH,
            "Create a FormGroup with 'name' and 'email' controls:",
            "this.form = this.fb.____",
            "this.form = this.fb.group({\n  name: [''],\n  email: ['']\n});",
            null,
            "Use FormBuilder's group() method",
            40
        );
        
        createExercise(
            lesson6,
            "Add Validators",
            "Apply validation to form controls",
            2,
            Exercise.ExerciseType.CODE_COMPLETION,
            "Add required validator to the email field:",
            "email: ['', ____]",
            "email: ['', Validators.required]",
            null,
            "Import Validators from @angular/forms",
            45
        );
        
        createExercise(
            lesson6,
            "Form Submission",
            "Handle form submit event",
            3,
            Exercise.ExerciseType.CODE_FROM_SCRATCH,
            "Create an onSubmit method that logs form value:",
            "onSubmit() {\n  ____\n}",
            "onSubmit() {\n  console.log(this.form.value);\n}",
            null,
            "Access form data via form.value",
            45
        );
        
        System.out.println("✅ Lessons and exercises seeded: 6 lessons, 18 exercises");
    }
    
    private Lesson createLesson(String title, String description, int order, 
                                Lesson.Difficulty difficulty, Lesson.Category category,
                                int xpReward, int estimatedMinutes) {
        Lesson lesson = new Lesson();
        lesson.setTitle(title);
        lesson.setDescription(description);
        lesson.setOrderIndex(order);
        lesson.setDifficulty(difficulty);
        lesson.setCategory(category);
        lesson.setXpReward(xpReward);
        lesson.setEstimatedMinutes(estimatedMinutes);
        lesson.setIsPublished(true);
        lesson.setTheory("Learn " + title + " concepts and best practices.");
        return lesson;
    }
    
    private void createExercise(Lesson lesson, String title, String description, int order,
                               Exercise.ExerciseType type, String question, String starterCode,
                               String solution, String testCases, String hint, int points) {
        Exercise exercise = new Exercise();
        exercise.setLesson(lesson);
        exercise.setTitle(title);
        exercise.setDescription(description);
        exercise.setOrderIndex(order);
        exercise.setType(type);
        exercise.setQuestion(question);
        exercise.setStarterCode(starterCode);
        exercise.setSolution(solution);
        exercise.setTestCases(testCases);
        exercise.setHint(hint);
        exercise.setPoints(points);
        exerciseRepository.save(exercise);
    }
}
