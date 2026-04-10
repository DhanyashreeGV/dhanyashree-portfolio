/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutAndSkills from './components/AboutAndSkills';
import Internship from './components/Internship';
import Projects from './components/Projects';
import AchievementsAndContact from './components/AchievementsAndContact';

export default function App() {
  return (
    <div className="min-h-screen font-sans">
      <Navbar />
      <main>
        <Hero />
        <AboutAndSkills />
        <Internship />
        <Projects />
        <AchievementsAndContact />
      </main>
    </div>
  );
}
