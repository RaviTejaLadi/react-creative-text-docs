import { SyntaxHighlighter } from '@/components/SyntaxHighLighter/SyntaxHighLighter';
import { FC } from 'react';

const licenseText = `MIT License

Copyright (c) 2025 React Creative Text Contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.`;

const MITLicensePage: FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6 flex items-start justify-center">
      <div className="w-full max-w-4xl bg-white dark:bg-gray-800 shadow-lg rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden">
        <header className="p-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
              MIT License
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Rendered for{' '}
              <span className="font-mono">
                React Creative Text Contributors
              </span>
            </p>
          </div>
        </header>

        <main className="p-4 border-t border-gray-100 dark:border-gray-700">
          <section className="prose max-w-none dark:prose-invert">
            <SyntaxHighlighter code={licenseText} />
          </section>

          <footer className="mt-6 text-xs text-gray-500 dark:text-gray-400">
            <p>
              Include this file (or its contents) with any distribution of your
              software where required by the MIT License.
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
};

export default MITLicensePage;
