import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateAttendanceSummary,
  calculateGrade,
  canAccessBatchMutation,
  filterCourses,
  formatDurationLabel,
  sanitizeSafeUrl,
  validateEnquiryInput,
  validatePhone,
} from './lmsLogic';

test('calculateGrade computes accurate academic letter grades', () => {
  assert.equal(calculateGrade(95, 100), 'A+');
  assert.equal(calculateGrade(82, 100), 'A');
  assert.equal(calculateGrade(74, 100), 'B+');
  assert.equal(calculateGrade(61, 100), 'B');
  assert.equal(calculateGrade(50, 100), 'C');
  assert.equal(calculateGrade(40, 100), 'D');
  assert.equal(calculateGrade(35, 100), 'F');
  assert.equal(calculateGrade(10, 0), 'N/A');
});

test('calculateAttendanceSummary computes percentages accurately including empty records', () => {
  assert.deepEqual(calculateAttendanceSummary([]), {
    present: 0,
    absent: 0,
    late: 0,
    total: 0,
    percentage: 0,
  });

  const summary = calculateAttendanceSummary([
    { status: 'present' },
    { status: 'present' },
    { status: 'late' },
    { status: 'absent' },
  ]);
  assert.equal(summary.present, 2);
  assert.equal(summary.late, 1);
  assert.equal(summary.absent, 1);
  assert.equal(summary.total, 4);
  assert.equal(summary.percentage, 75);
});

test('validatePhone and validateEnquiryInput catch invalid entries without bypassing validation', () => {
  assert.equal(validatePhone('+91 9643117042'), true);
  assert.equal(validatePhone('9643117042'), true);
  assert.equal(validatePhone('12345'), false);

  const invalidErrors = validateEnquiryInput({
    fullName: 'A',
    phone: '999',
    email: 'not-an-email',
    courseInterest: '',
  });
  assert.ok(invalidErrors.fullName);
  assert.ok(invalidErrors.phone);
  assert.ok(invalidErrors.email);
  assert.ok(invalidErrors.courseInterest);

  const validErrors = validateEnquiryInput({
    fullName: 'Rohan Sharma',
    phone: '+91 9643117042',
    email: 'rohan@example.com',
    courseInterest: 'Full Stack Development',
  });
  assert.deepEqual(validErrors, {});
});

test('sanitizeSafeUrl blocks javascript: and data: URIs while permitting safe paths', () => {
  assert.equal(sanitizeSafeUrl('javascript:alert(1)'), null);
  assert.equal(sanitizeSafeUrl('data:text/html,<script>alert(1)</script>'), null);
  assert.equal(sanitizeSafeUrl('/uploads/notes.pdf'), '/uploads/notes.pdf');
  assert.equal(sanitizeSafeUrl('https://example.com/file.pdf'), 'https://example.com/file.pdf');
});

test('filterCourses matches across syllabus topics, codes, and categories', () => {
  const sample = [
    {
      title: 'Cyber Security',
      code: 'CS-18',
      category: 'Career, Programming & Technology',
      description: 'Security training',
      syllabus: ['Networking', 'Cryptography', 'Digital Forensics'],
      skills: ['Linux'],
    },
    {
      title: 'CCA – Certificate in Computer Application',
      code: 'CCA',
      category: 'Computer & Accounting',
      description: '3 Months computer applications course',
      syllabus: ['MS Paint', 'NotePad', 'WordPad', 'MS Word', 'MS Excel', 'Advance Excel', 'PowerPoint'],
      skills: ['MS Office'],
    },
    {
      title: 'ADITSM – Advanced Diploma in Information Technology & System Management',
      code: 'ADITSM',
      category: 'Computer & Accounting',
      description: '18 Months IT and system management diploma',
      syllabus: ['Basic Computer', 'Advance Excel', 'Tally ERP-9', 'Windows Installation', 'Personality Development'],
      skills: ['Hardware'],
    },
  ];
  assert.equal(filterCourses(sample, 'cryptography', 'All').length, 1);
  assert.equal(filterCourses(sample, 'Advance Excel', 'All').length, 2);
  assert.equal(filterCourses(sample, 'Windows Installation', 'Computer & Accounting').length, 1);
  assert.equal(filterCourses(sample, '', 'Computer & Accounting').length, 2);
  assert.equal(filterCourses(sample, 'SolidWorks', 'All').length, 0);
});

test('canAccessBatchMutation enforces strict teacher batch scoping and admin override', () => {
  assert.equal(canAccessBatchMutation('admin', 1, 99), true);
  assert.equal(canAccessBatchMutation('teacher', 5, 5), true);
  assert.equal(canAccessBatchMutation('teacher', 5, 8), false);
  assert.equal(canAccessBatchMutation('student', 5, 5), false);
});

test('formatDurationLabel preserves supplied durations without inventing durations', () => {
  assert.equal(formatDurationLabel('6 Months'), '6 Months');
  assert.equal(formatDurationLabel(null), 'Confirmed at Admission');
  assert.equal(formatDurationLabel(''), 'Confirmed at Admission');
});
