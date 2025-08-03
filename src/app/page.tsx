'use client'


// import Counter from "@/components/Counter";
// import Clock from "@/components/Clock";
// import Button from "@/components/Button"
// import UserProfile from "@/components/UserProfile";
// import TodoList from "@/components/TodoList";
// import ContactForm from "@/components/ContactForm";
// import ThemeToggle from '@/components/ThemeToggle'
import NotesWidget from '@/components/NotesWidget'


export default function Home() {
  return (
    <div className="">
      {/* <Counter />
      <Clock />

      <div className="widget">
      <div className="flex flex-row gap-3 justify-center">
        <Button variant="primary" onClick={() => alert('Primary!')}>
          Primary Button
        </Button>
        <Button variant="secondary" onClick={() => alert('Secondary!')}>
          Secondary Button
        </Button>
        <Button variant="destructive" onClick={() => alert('Danger!')}>
          Destructive Button
        </Button>
        <Button disabled onClick={() => alert('Never fires')}>
          Disabled Button
        </Button>
        <Button variant='primary' onClick={() => alert('Sean is on fire!')}>
          Sean Button
        </Button>
      </div>
      <UserProfile />
      <TodoList />
      </div> */}

      {/* <ContactForm /> */}
      {/* <ThemeToggle /> */}
      <NotesWidget />
    </div>
  );
}
