/**
 * Calculate skill match percentage between required skills and user skills
 * @param {Array} requiredSkills - Skills required for the project
 * @param {Array} userSkills - Skills the user has
 * @returns {Number} - Percentage match (0-100)
 */
export const calculateSkillMatch = (requiredSkills, userSkills) => {
  if (!requiredSkills || requiredSkills.length === 0) {
    return 100; // If no required skills, consider it a perfect match
  }

  if (!userSkills || userSkills.length === 0) {
    return 0; // If user has no skills, no match
  }

  // Normalize skills to lowercase for comparison
  const normalizedRequired = requiredSkills.map(skill => skill.toLowerCase().trim());
  const normalizedUser = userSkills.map(skill => skill.toLowerCase().trim());

  // Count matching skills
  const matchingSkills = normalizedRequired.filter(skill => 
    normalizedUser.includes(skill)
  ).length;

  // Calculate percentage
  const matchPercentage = (matchingSkills / normalizedRequired.length) * 100;
  
  return Math.round(matchPercentage);
};

