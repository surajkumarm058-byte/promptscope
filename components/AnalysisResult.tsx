interface AnalysisResultProps {
  result: any;
}

export default function AnalysisResult({ result }: AnalysisResultProps) {

  if (!result) return null;

  return (
    <div className="mt-8 bg-slate-900 border border-slate-700 rounded-xl p-6">

      <h2 className="text-2xl font-bold">
        Prompt Quality Score
      </h2>

      <div className="text-5xl font-bold text-blue-400 mt-4">
        {result.score}/100
      </div>


      <h3 className="mt-6 font-semibold">
        Suggestions
      </h3>

      <ul className="mt-3 text-gray-300">
        {result.feedback.map(
          (item:string,index:number)=>(
            <li key={index}>
              • {item}
            </li>
          )
        )}
      </ul>

    </div>
  );
}